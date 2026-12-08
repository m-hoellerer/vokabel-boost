# Liest Vokabel.xlsx (Spalte A = Englisch, Spalte B = Deutsch) und erzeugt vokabeln.js für die App.
# Leerzeilen trennen die Vokabel-Sets. Eine Zeile mit "# Name" in Spalte A setzt den Namen des nächsten Sets.
# Aufruf (im Ordner Vokabel):  powershell -ExecutionPolicy Bypass -File tools\excel-import.ps1
param([string]$Excel, [string]$Out)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
if (-not $Excel) { $Excel = Join-Path $root 'Vokabel.xlsx' }
if (-not $Out)   { $Out   = Join-Path $root 'vokabeln.js' }

# Namen für Sets ohne "# Name"-Zeile: erstes englisches Wort des Blocks -> Set-Name
$SetNames = [ordered]@{
  'where'          = 'Unit 1'
  'zero'           = 'Zahlen 0–20'
  'page'           = 'Schulsachen'
  'ask'            = 'Wörter-Mix 1'
  'I'              = 'Ich bin … / Es gibt …'
  'school subject' = 'Wörter-Mix 2'
  'dining room'    = 'Zimmer im Haus'
  'sad'            = 'Gefühle & mehr'
  'behind'         = 'Wo ist was?'
  'fish'           = 'Haustiere'
  'cook'           = 'Was macht man wo?'
}
# Korrekturen: gelten nur, solange in der Excel-Datei noch genau der alte Wert steht
$Fixes = @(
  @{ en = 'answer';      wrong = 'fragen'; right = 'antworten' }
  @{ en = 'dining room'; wrong = '';       right = 'Esszimmer' }
)

$tmp = Join-Path ([IO.Path]::GetTempPath()) ('vokabel-import-' + [guid]::NewGuid())
New-Item -ItemType Directory $tmp | Out-Null
try {
  Copy-Item $Excel (Join-Path $tmp 'v.zip')
  Expand-Archive (Join-Path $tmp 'v.zip') (Join-Path $tmp 'x')
  $strings = @()
  $ssPath = Join-Path $tmp 'x\xl\sharedStrings.xml'
  if (Test-Path $ssPath) {
    [xml]$ss = Get-Content $ssPath -Raw -Encoding UTF8
    $strings = @($ss.sst.si | ForEach-Object {
      if ($_.t -is [string]) { $_.t } elseif ($_.t) { $_.t.'#text' }
      else { ($_.r | ForEach-Object { if ($_.t -is [string]) { $_.t } else { $_.t.'#text' } }) -join '' } })
  }
  [xml]$ws = Get-Content (Join-Path $tmp 'x\xl\worksheets\sheet1.xml') -Raw -Encoding UTF8

  function Get-CellText($c) {
    if (-not $c) { return '' }
    if ($c.t -eq 's') { return [string]$strings[[int]$c.v] }
    if ($c.t -eq 'inlineStr') { return [string]$c.is.t }
    return [string]$c.v
  }

  $rows = @{}
  $maxRow = 0
  foreach ($row in $ws.worksheet.sheetData.row) {
    $r = [int]$row.r; $a = ''; $b = ''
    foreach ($c in $row.c) {
      $col = ($c.r -replace '\d', '')
      if ($col -eq 'A') { $a = Get-CellText $c } elseif ($col -eq 'B') { $b = Get-CellText $c }
    }
    $rows[$r] = @{ en = ($a -replace '\s+', ' ').Trim(); de = ($b -replace '\s+', ' ').Trim() }
    if ($r -gt $maxRow) { $maxRow = $r }
  }

  $sets = New-Object System.Collections.ArrayList
  $cur = $null; $pendingName = $null; $warn = @()
  for ($r = 1; $r -le $maxRow + 1; $r++) {
    $row = $rows[$r]
    if (-not $row -or (-not $row.en -and -not $row.de)) { $cur = $null; continue }
    if ($row.en.StartsWith('#')) { $pendingName = $row.en.TrimStart('#').Trim(); $cur = $null; continue }
    if (-not $cur) { $cur = @{ name = $pendingName; first = $row.en; words = New-Object System.Collections.ArrayList }; [void]$sets.Add($cur); $pendingName = $null }
    $de = $row.de
    foreach ($f in $Fixes) { if ($row.en -eq $f.en -and $de -eq $f.wrong) { $de = $f.right; $warn += "Zeile ${r}: '$($row.en)' -> '$de' korrigiert (Excel: '$($row.de)')" } }
    if (-not $row.en -or -not $de) { $warn += "Zeile ${r}: unvollständig ('$($row.en)' / '$($row.de)') – übersprungen"; continue }
    [void]$cur.words.Add([ordered]@{ en = $row.en; de = $de })
  }

  $result = @(); $n = 0
  foreach ($s in $sets) {
    if ($s.words.Count -eq 0) { continue }
    $n++
    $name = if ($s.name) { $s.name } elseif ($SetNames.Contains($s.first)) { $SetNames[$s.first] } else { "Teil $n" }
    $slug = ($name.ToLower() -replace 'ä','ae' -replace 'ö','oe' -replace 'ü','ue' -replace 'ß','ss' -replace '[^a-z0-9]+','-').Trim('-')
    $id = if ($n -eq 1) { 'unit-1' } else { "xl-$slug" }
    $result += [ordered]@{ id = $id; name = $name; words = @($s.words) }
  }

  $json = ConvertTo-Json -InputObject $result -Depth 6 -Compress
  $sha = [Security.Cryptography.SHA1]::Create()
  $ver = -join ($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($json)) | Select-Object -First 6 | ForEach-Object { $_.ToString('x2') })
  $js = "// Automatisch erzeugt aus Vokabel.xlsx mit tools/excel-import.ps1 – nicht von Hand ändern.`n" +
        "window.VOKABEL_VERSION = '$ver';`nwindow.VOKABEL_SETS = $json;`n"
  [IO.File]::WriteAllText($Out, $js, (New-Object Text.UTF8Encoding $false))

  "Version $ver"
  $result | ForEach-Object { "{0,-16} {1,-26} {2,3} Vokabeln" -f $_.id, $_.name, $_.words.Count }
  $warn | ForEach-Object { "HINWEIS: $_" }
} finally { Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue }
