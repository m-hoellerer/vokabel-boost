// Biologie-Übungen für Lern-Boost (1. Klasse). Jedes Thema = eine Karte unter „🌿 Biologie“.
// Aufbau wie in uebungen.js (choice, write, match …), zusätzlich:
//   info  – Erklärung, die nach der Antwort angezeigt wird
// Beim Tippen ist Groß-/Kleinschreibung in Biologie egal.
// Hinweis: Wird der Text einer Aufgabe geändert, zählt sie in der Statistik als neue Aufgabe.

(function () {
  const KLASSEN = ['Fische', 'Amphibien', 'Reptilien', 'Vögel', 'Säugetiere'];
  const klasse = (name, pic, answer, info) => ({ type: 'choice', label: 'Zu welcher Wirbeltier-Klasse gehört …', pic, text: name, options: KLASSEN, answer, info });
  const leben = (name, answer, info) => ({ type: 'choice', label: 'Ist das ein Lebewesen?', text: name, options: ['ja', 'nein'], answer, info });
  const q = (text, options, info) => ({ type: 'choice', text, options, answer: options[0], info });

  window.UEBUNGEN_BIOLOGIE = [
    {
      id: 'b-leben', unit: 'Lebewesen', name: 'Kennzeichen des Lebens', icon: '🌱',
      desc: 'Woran erkennt man Lebewesen?',
      items: [
        { type: 'match', label: 'Verbinde das Kennzeichen mit dem Beispiel', pairs: [
          ['Bewegung', 'Eine Pflanze dreht sich zum Licht.'],
          ['Wachstum', 'Ein Baby wird größer.'],
          ['Fortpflanzung', 'Eine Katze bekommt Junge.'],
          ['Stoffwechsel', 'Ein Tier frisst und scheidet aus.'],
          ['Reizbarkeit', 'Die Pupille wird bei hellem Licht klein.'],
        ] },
        leben('ein Pilz', 'ja', 'Pilze wachsen, ernähren sich und pflanzen sich fort.'),
        leben('ein Stein', 'nein', 'Ein Stein wächst nicht, frisst nicht und bekommt keine Nachkommen.'),
        leben('ein Baum', 'ja'),
        leben('ein Auto', 'nein', 'Ein Auto bewegt sich zwar, zeigt aber nicht alle Kennzeichen des Lebens.'),
        leben('ein Feuer', 'nein', 'Feuer zeigt nicht alle Kennzeichen des Lebens – es pflanzt sich zum Beispiel nicht fort.'),
        q('Wie viele Kennzeichen des Lebens muss ein Lebewesen zeigen?', ['alle', 'eines', 'zwei'], 'Nur wer alle Kennzeichen zeigt, ist ein Lebewesen.'),
        { type: 'write', label: 'Wie heißt das Kennzeichen des Lebens?', prompt: 'Ein Lebewesen nimmt Nahrung auf und scheidet Abfallstoffe aus.', answer: 'Stoffwechsel' },
        { type: 'write', label: 'Wie heißt das Kennzeichen des Lebens?', prompt: 'Lebewesen bekommen Nachkommen.', answer: 'Fortpflanzung' },
        { type: 'write', label: 'Wie heißt das Kennzeichen des Lebens?', prompt: 'Lebewesen reagieren auf Licht, Wärme oder Geräusche.', answer: ['Reizbarkeit', 'Reaktion auf Reize'] },
      ],
    },
    {
      id: 'b-wirbeltiere', unit: 'Tiere', name: 'Wirbeltiere', icon: '🐸',
      desc: 'Fische, Amphibien, Reptilien, Vögel, Säugetiere',
      items: [
        klasse('der Frosch', '🐸', 'Amphibien'),
        klasse('der Wal', '🐋', 'Säugetiere', 'Wale atmen mit Lungen und säugen ihre Jungen mit Milch.'),
        klasse('der Pinguin', '🐧', 'Vögel', 'Pinguine haben Federn und legen Eier – auch wenn sie nicht fliegen können.'),
        klasse('die Eidechse', '🦎', 'Reptilien'),
        klasse('der Hai', '🦈', 'Fische'),
        klasse('die Fledermaus', '🦇', 'Säugetiere', 'Fledermäuse können fliegen, haben aber Fell und säugen ihre Jungen.'),
        klasse('das Krokodil', '🐊', 'Reptilien'),
        klasse('der Delfin', '🐬', 'Säugetiere', 'Delfine atmen mit Lungen – sie müssen zum Atmen auftauchen.'),
        klasse('die Schildkröte', '🐢', 'Reptilien'),
        klasse('die Eule', '🦉', 'Vögel'),
        klasse('die Blindschleiche', '🐍', 'Reptilien', 'Die Blindschleiche sieht aus wie eine Schlange, ist aber eine Echse ohne Beine – ein Reptil.'),
        { type: 'match', label: 'Verbinde die Klasse mit ihrem Merkmal', pairs: [
          ['Fische', 'atmen mit Kiemen'],
          ['Amphibien', 'Larven leben im Wasser'],
          ['Reptilien', 'trockene Haut mit Hornschuppen'],
          ['Vögel', 'haben Federn'],
          ['Säugetiere', 'Junge trinken Milch'],
        ] },
        q('Welche Tiere sind gleichwarm?', ['Vögel und Säugetiere', 'Fische und Amphibien', 'Reptilien und Fische'], 'Gleichwarm = die Körpertemperatur bleibt immer gleich. Fische, Amphibien und Reptilien sind wechselwarm.'),
        q('Was haben alle Wirbeltiere?', ['eine Wirbelsäule', 'Federn', 'Kiemen']),
        { type: 'write', label: 'Fachbegriff gesucht', prompt: 'Wie heißt die Verwandlung von der Kaulquappe zum Frosch?', answer: 'Metamorphose' },
      ],
    },
    {
      id: 'b-haustiere', unit: 'Tiere', name: 'Hund, Katze & Nutztiere', icon: '🐕',
      desc: 'Haustiere und Nutztiere kennenlernen',
      items: [
        q('Der Hund stammt ab vom …', ['Wolf', 'Fuchs', 'Bären']),
        q('Wie jagt die Katze?', ['Sie schleicht sich an und lauert.', 'Sie hetzt die Beute lange im Rudel.', 'Sie gräbt Fallen.'], 'Die Katze ist ein Schleichjäger. Der Wolf – der Vorfahre des Hundes – ist ein Hetzjäger.'),
        q('Hund und Katze sind …', ['Zehengänger', 'Sohlengänger', 'Paarhufer'], 'Sie gehen nur auf den Zehen. Der Mensch und der Bär sind Sohlengänger.'),
        q('Mit welchem Sinn nimmt der Hund am meisten wahr?', ['Geruchssinn', 'Geschmackssinn', 'Tastsinn']),
        q('Warum sieht die Katze in der Dämmerung gut?', ['Ihre Augen haben eine Schicht, die das Licht zurückwirft.', 'Sie riecht im Dunkeln besonders gut.', 'Ihre Pupillen sind immer ganz klein.'], 'Darum leuchten Katzenaugen im Dunkeln, wenn Licht hineinfällt.'),
        q('Hund und Katze haben ein …', ['Raubtiergebiss', 'Pflanzenfressergebiss', 'Nagetiergebiss']),
        q('Wie heißen die langen, spitzen Zähne von Hund und Katze?', ['Fangzähne', 'Mahlzähne', 'Milchzähne'], 'Mit den Fangzähnen packen und halten sie die Beute.'),
        q('Hunde leben gern in der Gruppe (im Rudel). Katzen sind eher …', ['Einzelgänger', 'Herdentiere', 'Schwarmtiere']),
        q('Das Rind ist ein …', ['Wiederkäuer', 'Fleischfresser', 'Allesfresser'], 'Der Magen des Rindes hat vier Teile: Pansen, Netzmagen, Blättermagen und Labmagen.'),
        q('Das Schwein frisst Pflanzen und Tiere. Es ist ein …', ['Allesfresser', 'Pflanzenfresser', 'Fleischfresser']),
        q('Rind und Schwein sind …', ['Paarhufer', 'Unpaarhufer', 'Sohlengänger'], 'Paarhufer laufen auf zwei Zehen mit Hufen. Das Pferd ist ein Unpaarhufer.'),
        { type: 'match', label: 'Was passt zusammen?', pairs: [
          ['Haustier', 'lebt mit uns im Haus, z. B. Katze'],
          ['Nutztier', 'liefert Milch, Eier oder Wolle'],
          ['Wildtier', 'lebt frei in der Natur, z. B. Fuchs'],
        ] },
      ],
    },
    {
      id: 'b-mensch', unit: 'Mensch', name: 'Skelett, Zähne & Sinne', icon: '🦴',
      desc: 'Unser Körper',
      items: [
        q('Wie viele Knochen hat ein erwachsener Mensch ungefähr?', ['206', '52', '1000']),
        q('Was schützt das Gehirn?', ['der Schädel', 'die Rippen', 'das Becken']),
        q('Was schützt Herz und Lunge?', ['der Brustkorb', 'der Schädel', 'die Wirbelsäule'], 'Der Brustkorb wird von den Rippen gebildet.'),
        q('Eine bewegliche Verbindung zwischen zwei Knochen heißt …', ['Gelenk', 'Sehne', 'Muskel']),
        q('Wie viele Zähne hat das Milchgebiss?', ['20', '32', '28']),
        q('Wie viele Zähne hat das bleibende Gebiss mit Weisheitszähnen?', ['32', '20', '24']),
        q('Welche Zähne beißen die Nahrung ab?', ['Schneidezähne', 'Backenzähne', 'Weisheitszähne']),
        q('Welche Zähne zermahlen die Nahrung?', ['Backenzähne', 'Schneidezähne', 'Eckzähne']),
        q('Was ist der härteste Stoff im Körper?', ['Zahnschmelz', 'Knochen', 'Fingernagel']),
        { type: 'match', label: 'Verbinde das Sinnesorgan mit dem Sinn', pairs: [
          ['Auge', 'sehen'], ['Ohr', 'hören'], ['Nase', 'riechen'], ['Zunge', 'schmecken'], ['Haut', 'tasten und fühlen'],
        ] },
        { type: 'write', label: 'Wie heißt dieses Sinnesorgan?', pic: '👂', answer: ['Ohr', 'das Ohr'] },
        { type: 'write', label: 'Wie heißt dieses Sinnesorgan?', pic: '👃', answer: ['Nase', 'die Nase'] },
        { type: 'write', label: 'Wie heißt dieses Sinnesorgan?', pic: '👅', answer: ['Zunge', 'die Zunge'] },
        { type: 'write', label: 'Fachbegriff gesucht', prompt: 'Wie heißt die Säule aus Wirbeln in deinem Rücken?', answer: ['Wirbelsäule', 'die Wirbelsäule'] },
      ],
    },
    {
      id: 'b-pflanzen', unit: 'Pflanzen', name: 'Blütenpflanzen', icon: '🌸',
      desc: 'Wurzel, Stängel, Blatt, Blüte',
      items: [
        { type: 'match', label: 'Welcher Pflanzenteil macht was?', pairs: [
          ['Wurzel', 'gibt Halt und nimmt Wasser auf'],
          ['Stängel', 'trägt die Blätter und leitet Wasser'],
          ['Blatt', 'stellt mit Sonnenlicht Nahrung her'],
          ['Blüte', 'dient der Fortpflanzung'],
        ] },
        { type: 'match', label: 'Die Teile der Blüte', pairs: [
          ['Kelchblätter', 'schützen die Knospe'],
          ['Kronblätter', 'locken Insekten an'],
          ['Staubblätter', 'bilden den Pollen'],
          ['Stempel', 'enthält den Fruchtknoten'],
        ] },
        q('Was brauchen Pflanzen für die Fotosynthese?', ['Licht, Wasser und Kohlenstoffdioxid', 'nur Erde', 'Dunkelheit und Wärme']),
        q('Was entsteht bei der Fotosynthese?', ['Traubenzucker und Sauerstoff', 'Kohlenstoffdioxid und Wasser', 'nur Wasser'], 'Den Sauerstoff brauchen Menschen und Tiere zum Atmen.'),
        q('Was ist Bestäubung?', ['Pollen kommt auf die Narbe.', 'Die Pflanze wird gegossen.', 'Die Blätter fallen ab.']),
        q('Wer bestäubt viele Blüten?', ['Insekten wie Bienen', 'Regenwürmer', 'Schnecken']),
        q('Der Stempel besteht aus Narbe, Griffel und …', ['Fruchtknoten', 'Staubbeutel', 'Kelchblatt']),
        q('Aus dem Fruchtknoten entsteht nach der Befruchtung die …', ['Frucht', 'Wurzel', 'Blüte']),
        q('Welcher Nadelbaum verliert im Herbst seine Nadeln?', ['Lärche', 'Fichte', 'Tanne']),
        { type: 'write', label: 'Fachbegriff gesucht', prompt: 'Wie heißt der grüne Farbstoff in den Blättern?', answer: ['Blattgrün', 'Chlorophyll'] },
        { type: 'write', label: 'Fachbegriff gesucht', prompt: 'Welcher Teil der Pflanze steckt im Boden?', answer: ['Wurzel', 'die Wurzel', 'Wurzeln', 'die Wurzeln'] },
      ],
    },
  ];
})();
