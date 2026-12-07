// Deutsch-Übungen für Lern-Boost (1. Klasse). Jedes Thema = eine Karte unter „📖 Deutsch“.
// Aufbau wie in uebungen.js (choice, write, order, dialog, match) – zusätzlich:
//   say   – bei write: Wort wird auf Deutsch vorgesprochen (Hör-Diktat)
//   info  – Erklärung, die nach der Antwort angezeigt wird
//
// Bewertung beim Tippen in Deutsch: Groß-/Kleinschreibung ZÄHLT (wie bei der Schularbeit).
// Beistriche und der Punkt am Satzende sind egal. Soll bei einer Aufgabe groß/klein egal sein: anyCase: true
// Hinweis: Wird der Text einer Aufgabe geändert, zählt sie in der Statistik als neue Aufgabe.

(function () {
  const WA = ['Nomen', 'Verb', 'Adjektiv'];
  const wortart = (wort, answer) => ({ type: 'choice', label: 'Welche Wortart ist das?', text: wort, options: WA, answer });

  const DAS = 'Hier kannst du „dieses“ oder „welches“ einsetzen → das.';
  const DASS = 'Hier passt weder „dieses“ noch „welches“ → dass.';
  const dd = (text, answer, big) => ({ type: 'choice', text, options: big ? ['Das', 'Dass'] : ['das', 'dass'], answer, info: /^das$/i.test(answer) ? DAS : DASS });

  const ZF = ['Präsens', 'Präteritum', 'Perfekt', 'Futur'];
  const ZF_INFO = { 'Präsens': 'Präsens = Gegenwart', 'Präteritum': 'Präteritum = Mitvergangenheit', 'Perfekt': 'Perfekt = Vergangenheit (mit „haben“ oder „sein“)', 'Futur': 'Futur = Zukunft (mit „werden“)' };
  const zeit = (text, answer) => ({ type: 'choice', label: 'Welche Zeitform ist das?', text, options: ZF, answer, info: ZF_INFO[answer] });
  const praet = (prompt, answer) => ({ type: 'write', label: 'Setze ins Präteritum (Mitvergangenheit)', prompt, answer });

  const FAELLE = ['1. Fall', '2. Fall', '3. Fall', '4. Fall'];
  const FALL_INFO = { '1. Fall': 'Wer oder was? → 1. Fall (Nominativ)', '2. Fall': 'Wessen? → 2. Fall (Genitiv)', '3. Fall': 'Wem? → 3. Fall (Dativ)', '4. Fall': 'Wen oder was? → 4. Fall (Akkusativ)' };
  const fall = (text, answer) => ({ type: 'choice', label: 'In welchem Fall steht das Wort in „…“?', text, options: FAELLE, answer, info: FALL_INFO[answer] });

  const schreib = (options) => ({ type: 'choice', label: 'Welches Wort ist richtig geschrieben?', options, answer: options[0] });
  const gross = (text, options, answer, info) => ({ type: 'choice', label: 'Groß oder klein?', text, options, answer, info });
  const abschreiben = (prompt, answer) => ({ type: 'write', label: 'Schreib den Satz richtig (Groß-/Kleinschreibung!)', prompt, answer });
  const diktat = (word, info) => ({ type: 'write', say: word, answer: word, info });

  window.UEBUNGEN_DEUTSCH = [
    {
      id: 'd-wortarten', unit: 'Grammatik', name: 'Wortarten', icon: '🏷️',
      desc: 'Nomen, Verb, Adjektiv erkennen',
      items: [
        wortart('Baum', 'Nomen'), wortart('laufen', 'Verb'), wortart('schnell', 'Adjektiv'),
        wortart('Freundschaft', 'Nomen'), wortart('schreiben', 'Verb'), wortart('bunt', 'Adjektiv'),
        wortart('Schule', 'Nomen'), wortart('lachen', 'Verb'), wortart('müde', 'Adjektiv'),
        wortart('Angst', 'Nomen'), wortart('denken', 'Verb'), wortart('freundlich', 'Adjektiv'),
        { type: 'choice', text: 'Die Katze „schläft“ auf dem Sofa.', label: 'Welche Wortart ist das Wort in „…“?', options: WA, answer: 'Verb' },
        { type: 'choice', text: 'Mein Bruder hat einen „roten“ Ball.', label: 'Welche Wortart ist das Wort in „…“?', options: WA, answer: 'Adjektiv' },
        { type: 'choice', text: 'Wir gehen heute in den „Park“.', label: 'Welche Wortart ist das Wort in „…“?', options: WA, answer: 'Nomen' },
        { type: 'match', label: 'Verbinde die Wortart mit den Beispielen', pairs: [
          ['Nomen (Namenwort)', 'Hund, Schule, Freude'],
          ['Verb (Zeitwort)', 'laufen, essen, denken'],
          ['Adjektiv (Eigenschaftswort)', 'klein, rot, lustig'],
          ['Artikel (Begleiter)', 'der, die, das'],
        ] },
      ],
    },
    {
      id: 'd-gross', unit: 'Rechtschreibung', name: 'Groß oder klein?', icon: '🔠',
      desc: 'Nomen und Satzanfang schreibt man groß',
      items: [
        gross('Im ___ blühen die Blumen.', ['Frühling', 'frühling'], 'Frühling', 'Frühling ist ein Nomen → groß.'),
        gross('Mein ___ heißt Max.', ['Bruder', 'bruder'], 'Bruder', 'Bruder ist ein Nomen → groß.'),
        gross('Die Kinder ___ im Garten.', ['spielen', 'Spielen'], 'spielen', 'spielen ist ein Verb → klein.'),
        gross('Das Wasser ist sehr ___.', ['kalt', 'Kalt'], 'kalt', 'kalt ist ein Adjektiv → klein.'),
        gross('Wir fahren mit dem ___ zur Schule.', ['Bus', 'bus'], 'Bus', 'Bus ist ein Nomen → groß.'),
        gross('Ich habe große ___ vor Spinnen.', ['Angst', 'angst'], 'Angst', 'Angst ist ein Nomen → groß. Probe: die Angst.'),
        gross('Meine Oma ist sehr ___.', ['nett', 'Nett'], 'nett', 'nett ist ein Adjektiv → klein.'),
        gross('Beim ___ brauche ich Ruhe.', ['Lesen', 'lesen'], 'Lesen', 'Nach „beim“ wird das Verb zum Nomen → groß.'),
        abschreiben('der hund bellt laut.', 'Der Hund bellt laut.'),
        abschreiben('meine schwester liest ein buch.', 'Meine Schwester liest ein Buch.'),
        abschreiben('die katze schläft auf dem sofa.', 'Die Katze schläft auf dem Sofa.'),
        abschreiben('am montag haben wir turnen.', 'Am Montag haben wir Turnen.'),
        abschreiben('mein freund hat einen roten ball.', 'Mein Freund hat einen roten Ball.'),
      ],
    },
    {
      id: 'd-dasdass', unit: 'Rechtschreibung', name: 'das oder dass?', icon: '🤔',
      desc: 'Passt „dieses“ oder „welches“? → das',
      items: [
        dd('Ich weiß, ___ du recht hast.', 'dass'),
        dd('___ Buch ist spannend.', 'Das', true),
        dd('Das ist das Haus, ___ mir gefällt.', 'das'),
        dd('Ich hoffe, ___ es morgen schneit.', 'dass'),
        dd('Er sagt, ___ er krank ist.', 'dass'),
        dd('Siehst du ___ Pferd dort?', 'das'),
        dd('Das Fahrrad, ___ im Hof steht, gehört mir.', 'das'),
        dd('Es freut mich, ___ du kommst.', 'dass'),
        dd('Mama sagt, ___ wir leise sein sollen.', 'dass'),
        dd('Kennst du ___ Lied?', 'das'),
        { type: 'write', label: 'Ergänze: das oder dass?', prompt: 'Ich finde es toll, ___ du mir hilfst.', answer: 'dass', info: DASS },
        { type: 'write', label: 'Ergänze: das oder dass?', prompt: 'Das Bild, ___ an der Wand hängt, ist von mir.', answer: 'das', info: DAS },
      ],
    },
    {
      id: 'd-zeiten', unit: 'Grammatik', name: 'Zeitformen', icon: '⏰',
      desc: 'Präsens, Präteritum, Perfekt, Futur',
      items: [
        zeit('Ich spiele Fußball.', 'Präsens'),
        zeit('Wir gingen in den Park.', 'Präteritum'),
        zeit('Sie hat ein Eis gegessen.', 'Perfekt'),
        zeit('Der Hund bellte laut.', 'Präteritum'),
        zeit('Ich bin nach Hause gelaufen.', 'Perfekt'),
        zeit('Morgen werde ich lernen.', 'Futur'),
        zeit('Tom liest ein Buch.', 'Präsens'),
        zeit('Es wird bald regnen.', 'Futur'),
        praet('ich gehe → ich ___', 'ging'),
        praet('er läuft → er ___', 'lief'),
        praet('wir singen → wir ___', 'sangen'),
        praet('du schreibst → du ___', 'schriebst'),
        praet('sie isst → sie ___', 'aß'),
        praet('ich lese → ich ___', 'las'),
        praet('wir spielen → wir ___', 'spielten'),
        praet('er fährt → er ___', 'fuhr'),
      ],
    },
    {
      id: 'd-faelle', unit: 'Grammatik', name: 'Die 4 Fälle', icon: '❓',
      desc: 'Wer oder was? Wessen? Wem? Wen oder was?',
      items: [
        { type: 'match', label: 'Verbinde den Fall mit der Frage', pairs: [
          ['1. Fall (Nominativ)', 'Wer oder was?'],
          ['2. Fall (Genitiv)', 'Wessen?'],
          ['3. Fall (Dativ)', 'Wem?'],
          ['4. Fall (Akkusativ)', 'Wen oder was?'],
        ] },
        fall('„Der Hund“ bellt.', '1. Fall'),
        fall('Ich sehe „den Hund“.', '4. Fall'),
        fall('Ich gebe „dem Hund“ einen Knochen.', '3. Fall'),
        fall('Das ist das Spielzeug „des Hundes“.', '2. Fall'),
        fall('„Die Lehrerin“ erklärt die Aufgabe.', '1. Fall'),
        fall('Ich helfe „meiner Mutter“.', '3. Fall'),
        fall('Wir kaufen „einen Kuchen“.', '4. Fall'),
        fall('Das Auto „meines Vaters“ ist rot.', '2. Fall'),
        fall('Lisa schenkt „ihrer Freundin“ ein Buch.', '3. Fall'),
        fall('Tom liest „das Buch“.', '4. Fall'),
        { type: 'choice', text: 'Mit welcher Frage findest du den 3. Fall?', options: ['Wem?', 'Wen oder was?', 'Wessen?', 'Wer oder was?'], answer: 'Wem?' },
      ],
    },
    {
      id: 'd-recht', unit: 'Rechtschreibung', name: 'Richtig schreiben', icon: '✍️',
      desc: 'ie, ss/ß, doppelte Mitlaute, Hör-Diktat',
      items: [
        schreib(['Fahrrad', 'Fahrad', 'Farrad']),
        schreib(['Straße', 'Strasse', 'Strase']),
        schreib(['Spiegel', 'Spigel', 'Spiehgel']),
        schreib(['Fluss', 'Fluß', 'Flus']),
        schreib(['Zimmer', 'Zimer', 'Ziemer']),
        schreib(['Biene', 'Bine', 'Bihne']),
        schreib(['vielleicht', 'vieleicht', 'fielleicht']),
        schreib(['Kätzchen', 'Ketzchen', 'Kätschen']),
        { type: 'choice', label: 'ie oder i?', text: 'Der Hund l___gt im Korb.', options: ['ie', 'i'], answer: 'ie', info: 'Langes i schreibt man meistens „ie“.' },
        { type: 'choice', label: 'ie oder i?', text: 'Die K___nder spielen.', options: ['ie', 'i'], answer: 'i', info: 'Kurzes i → nur „i“.' },
        { type: 'choice', label: 'ss oder ß?', text: 'Das Wa___er ist kalt.', options: ['ss', 'ß'], answer: 'ss', info: 'Nach einem kurzen Selbstlaut → ss.' },
        { type: 'choice', label: 'ss oder ß?', text: 'Die Stra___e ist nass.', options: ['ss', 'ß'], answer: 'ß', info: 'Nach einem langen Selbstlaut → ß.' },
        { type: 'choice', label: 'ss oder ß?', text: 'Ich e___e gern Obst.', options: ['ss', 'ß'], answer: 'ss', info: 'Kurzes e → ss.' },
        diktat('Schmetterling'),
        diktat('Geschenk'),
        diktat('Wasser'),
        diktat('Brille'),
        diktat('Blätter', 'Blatt → Blätter: darum ä.'),
        diktat('fliegen', 'fliegen ist ein Verb → klein.'),
      ],
    },
  ];
})();
