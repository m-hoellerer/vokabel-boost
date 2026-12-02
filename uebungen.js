// Übungen für Vokabel-Boost (Grammatik, Sätze, Dialoge, Hören).
// Eigene Übungen im Stil des Arbeitsbuchs. Jedes Thema = eine Karte unter "✏️ Übungen".
//
// Aufgaben-Typen:
//   choice  – richtige Form antippen.  text: Satz mit ___ , options: [...], answer
//             optional: say (Wort wird vorgesprochen = Hör-Übung), pic (Emoji), label, de
//   write   – selbst tippen.            answer: "…" oder ["…", "…"] (Alternativen)
//             prompt: Satz/Wort (mit ___ = Lücke), pic (Emoji), spell: Wort wird buchstabiert
//   order   – Wörter ordnen.            answer: der richtige Satz (Wörter werden gemischt)
//   dialog  – Dialog ordnen.            lines: [["Name", "Satz"], …] in richtiger Reihenfolge
//   match   – Satzhälften verbinden.    pairs: [["links", "rechts"], …]
//
// Bewertung beim Tippen: Groß-/Kleinschreibung, Beistriche und Punkt am Ende sind egal –
// Apostroph, Fragezeichen und Wortreihenfolge zählen.
// Hinweis: Wird der Text einer Aufgabe geändert, zählt sie in der Statistik als neue Aufgabe.

window.UEBUNGEN = [
  {
    id: 'u2-faecher', unit: 'Unit 2', name: 'Schulfächer & Farben', icon: '🎨',
    desc: 'Bild → Wort, Sätze über dein Lieblingsfach',
    items: [
      { type: 'write', label: 'Welches Schulfach ist das?', pic: '🎨', answer: 'art', de: 'Bildnerische Erziehung' },
      { type: 'write', label: 'Welches Schulfach ist das?', pic: '➕➗', answer: 'maths', de: 'Mathematik' },
      { type: 'write', label: 'Welches Schulfach ist das?', pic: '🎵', answer: 'music', de: 'Musik' },
      { type: 'write', label: 'Welches Schulfach ist das?', pic: '🏀', answer: ['PE', 'P.E.'], de: 'Turnen / Sport' },
      { type: 'write', label: 'Welches Schulfach ist das?', pic: '🌍', answer: 'geography', de: 'Geografie' },
      { type: 'write', label: 'Welches Schulfach ist das?', pic: '🔬🌿', answer: 'biology', de: 'Biologie' },
      { type: 'write', label: 'Welches Schulfach ist das?', pic: '🇩🇪📕', answer: 'German', de: 'Deutsch' },
      { type: 'write', label: 'Welches Schulfach ist das?', pic: '🇬🇧👋', answer: 'English', de: 'Englisch' },
      { type: 'write', label: 'Welche Farbe ist das?', pic: '🟩', answer: 'green' },
      { type: 'write', label: 'Welche Farbe ist das?', pic: '🟨', answer: 'yellow' },
      { type: 'write', label: 'Welche Farbe ist das?', pic: '🟫', answer: 'brown' },
      { type: 'write', label: 'Welche Farbe ist das?', pic: '⬜', answer: 'white' },
      { type: 'write', label: 'Welche Farbe ist das?', pic: '🟧', answer: 'orange' },
      { type: 'write', label: 'Schreib den Satz auf Englisch', prompt: 'Meine Nummer 1 ist Musik.', answer: ['My number one is music.', 'My number 1 is music.'] },
      { type: 'write', label: 'Schreib den Satz auf Englisch', prompt: 'Meine Nummer 2 ist Geografie.', answer: ['My number two is geography.', 'My number 2 is geography.'] },
      { type: 'write', label: 'Schreib den Satz auf Englisch', prompt: 'Ich mag Englisch und Mathe.', answer: 'I like English and maths.' },
      { type: 'choice', text: 'Hi, I like art and maths. What about ___?', options: ['you', 'me', 'he'], answer: 'you', de: 'Hallo, ich mag BE und Mathe. Und du?' },
      { type: 'order', answer: 'My number one is PE.' },
    ],
  },
  {
    id: 'u2-be', unit: 'Unit 2', name: 'be: am / is / are', icon: '🧩',
    desc: 'Die richtige Form von „be“',
    items: [
      { type: 'choice', text: 'I ___ eleven years old.', options: ['am', 'is', 'are'], answer: 'am' },
      { type: 'choice', text: 'My teacher ___ very nice.', options: ['am', 'is', 'are'], answer: 'is' },
      { type: 'choice', text: 'We ___ in the red team.', options: ['am', 'is', 'are'], answer: 'are' },
      { type: 'choice', text: 'Tom ___ in class 6B.', options: ['am', 'is', 'are'], answer: 'is' },
      { type: 'choice', text: 'You ___ my best friend.', options: ['am', 'is', 'are'], answer: 'are' },
      { type: 'choice', text: 'It ___ a new laptop.', options: ['am', 'is', 'are'], answer: 'is' },
      { type: 'choice', text: 'Emma and Lily ___ in Year 6.', options: ['am', 'is', 'are'], answer: 'are' },
      { type: 'choice', text: 'I ___ in the art club.', options: ['am', 'is', 'are'], answer: 'am' },
      { type: 'choice', text: 'The books ___ in my bag.', options: ['am', 'is', 'are'], answer: 'are' },
      { type: 'write', label: 'Schreib die richtige Form von „be“', prompt: 'My name ___ Charlie.', answer: 'is' },
      { type: 'write', label: 'Schreib die richtige Form von „be“', prompt: 'There ___ 20 children in my class.', answer: 'are' },
      { type: 'write', label: 'Schreib die richtige Form von „be“', prompt: 'Our English teacher ___ from London.', answer: 'is' },
      { type: 'write', label: 'Schreib die richtige Form von „be“', prompt: 'I ___ happy today.', answer: 'am' },
      { type: 'write', label: 'Schreib die richtige Form von „be“', prompt: 'My favourite subjects ___ art and PE.', answer: 'are' },
    ],
  },
  {
    id: 'u2-kurz', unit: 'Unit 2', name: 'Kurzformen', icon: '✂️',
    desc: 'I’m, you’re, he’s … – mit Apostroph!',
    items: [
      { type: 'write', label: 'Schreib den Satz mit Kurzform', prompt: 'I am in class 6A.', answer: "I'm in class 6A." },
      { type: 'write', label: 'Schreib den Satz mit Kurzform', prompt: 'He is a maths teacher.', answer: "He's a maths teacher." },
      { type: 'write', label: 'Schreib den Satz mit Kurzform', prompt: 'She is my friend.', answer: "She's my friend." },
      { type: 'write', label: 'Schreib den Satz mit Kurzform', prompt: 'It is a cool website.', answer: "It's a cool website." },
      { type: 'write', label: 'Schreib den Satz mit Kurzform', prompt: 'We are a great team.', answer: "We're a great team." },
      { type: 'write', label: 'Schreib den Satz mit Kurzform', prompt: 'You are in the blue team.', answer: "You're in the blue team." },
      { type: 'write', label: 'Schreib den Satz mit Kurzform', prompt: 'They are in my class.', answer: "They're in my class." },
      { type: 'write', label: 'Schreib den Satz mit Kurzform', prompt: 'My name is Lucy.', answer: "My name's Lucy." },
      { type: 'choice', label: 'Miss Bloom ist eine Lehrerin.', pic: '👩‍🏫', text: '___ an art teacher.', options: ["She's", "He's", "It's"], answer: "She's" },
      { type: 'choice', label: 'Mr Black ist ein Lehrer.', pic: '👨‍🏫', text: '___ my biology teacher.', options: ["He's", "She's", 'His'], answer: "He's" },
      { type: 'choice', label: 'Welche Schreibweise ist richtig?', text: '___ in Year 6.', options: ["I'm", 'Im', "I'am"], answer: "I'm" },
      { type: 'choice', label: 'Welche Schreibweise ist richtig?', text: '___ my friends.', options: ["They're", 'Theyre', "They'are"], answer: "They're" },
    ],
  },
  {
    id: 'u2-pronomen', unit: 'Unit 2', name: 'Subjektpronomen', icon: '👉',
    desc: 'I, you, he, she, it, we, they',
    items: [
      { type: 'choice', label: 'Das ist Lucy.', pic: '👧', text: "___'s in my class.", options: ['He', 'She', 'It'], answer: 'She' },
      { type: 'choice', label: 'Das ist Max.', pic: '👦', text: "___'s twelve.", options: ['He', 'She', 'It'], answer: 'He' },
      { type: 'choice', label: 'Das ist mein neues Fahrrad.', pic: '🚲', text: "___'s very cool.", options: ['He', 'She', 'It'], answer: 'It' },
      { type: 'choice', label: 'Mia und Ben', pic: '👧👦', text: "___'re my friends.", options: ['We', 'They', 'You'], answer: 'They' },
      { type: 'choice', label: 'Du sprichst über dich selbst.', pic: '🙋', text: "___'m in Year 6.", options: ['I', 'You', 'He'], answer: 'I' },
      { type: 'choice', label: 'Leo und ich', pic: '👫', text: "___'re in the green team.", options: ['We', 'They', 'You'], answer: 'We' },
      { type: 'choice', label: 'Du sprichst mit deinem Freund.', pic: '👉🧒', text: "___'re very nice!", options: ['You', 'They', 'We'], answer: 'You' },
      { type: 'match', pairs: [
        ['This is Anna.', "She's in my class."],
        ['Ben and Tim are my friends.', "They're in 6C."],
        ['My brother is ten.', "He's in Year 5."],
        ['This is my new tablet.', "It's very good."],
        ['How are you?', "I'm fine, thanks."],
        ['Lisa and I are twelve.', "We're good friends."],
      ] },
      { type: 'write', label: 'Ergänze das Pronomen', prompt: "Look, two girls from my class! ___'re Emma and Lily.", answer: 'They' },
      { type: 'write', label: 'Ergänze das Pronomen', prompt: "Who is that? – That's Tom. ___'s my friend.", answer: 'He' },
      { type: 'write', label: 'Ergänze das Pronomen', prompt: "Hi, ___'m Michael. I'm in Year 6.", answer: 'I' },
      { type: 'write', label: 'Ergänze das Pronomen', prompt: "Nick, ___'re in the blue team.", answer: 'you' },
    ],
  },
  {
    id: 'u2-saetze', unit: 'Unit 2', name: 'Sätze & Dialoge', icon: '💬',
    desc: 'Wörter ordnen, Dialoge sortieren',
    items: [
      { type: 'order', answer: "I'm in class 6A, Mr Black." },
      { type: 'order', answer: "She's in 7A and he's in 7B." },
      { type: 'order', answer: 'Tom, how are you today?' },
      { type: 'order', answer: "It's my English homework, Miss." },
      { type: 'order', answer: 'Where is my water bottle?' },
      { type: 'order', answer: 'My number two is geography.' },
      { type: 'dialog', lines: [
        ['Lena', 'Hi, Mr Brown.'],
        ['Mr Brown', 'Hello, Lena. How are you?'],
        ['Lena', "I'm fine, thank you."],
      ] },
      { type: 'dialog', lines: [
        ['Ben', "Miss Green, it's my maths homework."],
        ['Miss Green', "Sorry, Ben. I'm the music teacher."],
        ['Ben', 'Oh, OK!'],
      ] },
      { type: 'dialog', lines: [
        ['Sara', 'Hi! I like art and English. What about you?'],
        ['Paul', 'I like PE and maths.'],
        ['Sara', 'Cool! Is your teacher nice?'],
        ['Paul', "Yes, she's very nice."],
      ] },
    ],
  },
  {
    id: 'u2-hoeren', unit: 'Unit 2', name: 'Alphabet & Hören', icon: '🎧',
    desc: 'Genau hinhören, Buchstabieren verstehen',
    items: [
      { type: 'choice', say: 'three', options: ['three', 'tree'], answer: 'three' },
      { type: 'choice', say: 'write', options: ['white', 'write'], answer: 'write' },
      { type: 'choice', say: 'glass', options: ['class', 'glass'], answer: 'glass' },
      { type: 'choice', say: 'look', options: ['book', 'look'], answer: 'look' },
      { type: 'choice', say: 'great', options: ['green', 'great'], answer: 'great' },
      { type: 'write', spell: 'pencil', answer: 'pencil' },
      { type: 'write', spell: 'ruler', answer: 'ruler' },
      { type: 'write', spell: 'teacher', answer: 'teacher' },
      { type: 'write', spell: 'homework', answer: 'homework' },
      { type: 'write', spell: 'friend', answer: 'friend' },
      { type: 'write', spell: 'school', answer: 'school' },
    ],
  },
];
