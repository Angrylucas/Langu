import type { Language } from '../types/database'

export interface SeedFlashcard {
  word: string
  translation: string
  example_sentence: string
  from_language: Language
  to_language: Language
  difficulty: number
}

export interface SeedGrammarExercise {
  question: string
  options: string[]
  correct_answer: string
  explanation: string
  exercise_type: 'multiple_choice' | 'fill_blank'
  from_language: Language
  to_language: Language
}

// ─── English → German ────────────────────────────────────────────────────────
const enToDeCards: SeedFlashcard[] = [
  { word: 'apple', translation: 'der Apfel', example_sentence: 'I eat an apple every day. / Ich esse jeden Tag einen Apfel.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'house', translation: 'das Haus', example_sentence: 'The house is big. / Das Haus ist groß.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'cat', translation: 'die Katze', example_sentence: 'My cat is sleeping. / Meine Katze schläft.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'water', translation: 'das Wasser', example_sentence: 'Can I have some water? / Kann ich etwas Wasser haben?', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'book', translation: 'das Buch', example_sentence: 'I am reading a book. / Ich lese ein Buch.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'friend', translation: 'der Freund / die Freundin', example_sentence: 'She is my best friend. / Sie ist meine beste Freundin.', from_language: 'english', to_language: 'german', difficulty: 2 },
  { word: 'school', translation: 'die Schule', example_sentence: 'The school starts at 8 am. / Die Schule beginnt um 8 Uhr.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'dog', translation: 'der Hund', example_sentence: 'The dog barks loudly. / Der Hund bellt laut.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'sun', translation: 'die Sonne', example_sentence: 'The sun is shining today. / Die Sonne scheint heute.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'time', translation: 'die Zeit', example_sentence: 'I don\'t have time. / Ich habe keine Zeit.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'city', translation: 'die Stadt', example_sentence: 'Berlin is a big city. / Berlin ist eine große Stadt.', from_language: 'english', to_language: 'german', difficulty: 2 },
  { word: 'night', translation: 'die Nacht', example_sentence: 'Good night! / Gute Nacht!', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'door', translation: 'die Tür', example_sentence: 'Please close the door. / Bitte schließe die Tür.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'bread', translation: 'das Brot', example_sentence: 'I like fresh bread. / Ich mag frisches Brot.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'beautiful', translation: 'schön', example_sentence: 'What a beautiful day! / Was für ein schöner Tag!', from_language: 'english', to_language: 'german', difficulty: 2 },
  { word: 'train', translation: 'der Zug', example_sentence: 'The train is late. / Der Zug hat Verspätung.', from_language: 'english', to_language: 'german', difficulty: 2 },
  { word: 'love', translation: 'die Liebe', example_sentence: 'Love is everywhere. / Liebe ist überall.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'happy', translation: 'glücklich', example_sentence: 'I am very happy today. / Ich bin heute sehr glücklich.', from_language: 'english', to_language: 'german', difficulty: 2 },
  { word: 'food', translation: 'das Essen', example_sentence: 'German food is delicious. / Deutsches Essen ist lecker.', from_language: 'english', to_language: 'german', difficulty: 1 },
  { word: 'cold', translation: 'kalt', example_sentence: 'It is very cold outside. / Draußen ist es sehr kalt.', from_language: 'english', to_language: 'german', difficulty: 1 },
]

// ─── English → Swedish ───────────────────────────────────────────────────────
const enToSvCards: SeedFlashcard[] = [
  { word: 'apple', translation: 'äpple', example_sentence: 'I eat an apple. / Jag äter ett äpple.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'house', translation: 'hus', example_sentence: 'The house is red. / Huset är rött.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'cat', translation: 'katt', example_sentence: 'The cat is sleeping. / Katten sover.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'water', translation: 'vatten', example_sentence: 'I drink water. / Jag dricker vatten.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'book', translation: 'bok', example_sentence: 'She reads a book. / Hon läser en bok.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'friend', translation: 'vän', example_sentence: 'He is my friend. / Han är min vän.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'school', translation: 'skola', example_sentence: 'I go to school. / Jag går till skolan.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'dog', translation: 'hund', example_sentence: 'The dog runs fast. / Hunden springer snabbt.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'sun', translation: 'sol', example_sentence: 'The sun is bright. / Solen lyser starkt.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'time', translation: 'tid', example_sentence: 'Time flies. / Tiden flyger.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'city', translation: 'stad', example_sentence: 'Stockholm is a beautiful city. / Stockholm är en vacker stad.', from_language: 'english', to_language: 'swedish', difficulty: 2 },
  { word: 'night', translation: 'natt', example_sentence: 'Good night! / God natt!', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'door', translation: 'dörr', example_sentence: 'Open the door please. / Öppna dörren tack.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'bread', translation: 'bröd', example_sentence: 'Swedish bread is great. / Svenskt bröd är gott.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'beautiful', translation: 'vacker', example_sentence: 'What a beautiful view! / Vilken vacker utsikt!', from_language: 'english', to_language: 'swedish', difficulty: 2 },
  { word: 'train', translation: 'tåg', example_sentence: 'The train is coming. / Tåget kommer.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'love', translation: 'kärlek', example_sentence: 'Love is kind. / Kärlek är snäll.', from_language: 'english', to_language: 'swedish', difficulty: 2 },
  { word: 'happy', translation: 'glad', example_sentence: 'I am very happy! / Jag är mycket glad!', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'food', translation: 'mat', example_sentence: 'The food is delicious. / Maten är utsökt.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
  { word: 'cold', translation: 'kall', example_sentence: 'It is cold today. / Det är kallt idag.', from_language: 'english', to_language: 'swedish', difficulty: 1 },
]

// ─── German → Swedish ────────────────────────────────────────────────────────
const deToSvCards: SeedFlashcard[] = [
  { word: 'Apfel', translation: 'äpple', example_sentence: 'Ich esse einen Apfel. / Jag äter ett äpple.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Haus', translation: 'hus', example_sentence: 'Das Haus ist groß. / Huset är stort.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Katze', translation: 'katt', example_sentence: 'Die Katze schläft. / Katten sover.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Wasser', translation: 'vatten', example_sentence: 'Das Wasser ist kalt. / Vattnet är kallt.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Buch', translation: 'bok', example_sentence: 'Ich lese das Buch. / Jag läser boken.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Freund', translation: 'vän', example_sentence: 'Er ist mein Freund. / Han är min vän.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Schule', translation: 'skola', example_sentence: 'Die Schule beginnt früh. / Skolan börjar tidigt.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Hund', translation: 'hund', example_sentence: 'Der Hund bellt. / Hunden skäller.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Sonne', translation: 'sol', example_sentence: 'Die Sonne scheint. / Solen skiner.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Zeit', translation: 'tid', example_sentence: 'Ich habe keine Zeit. / Jag har ingen tid.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Stadt', translation: 'stad', example_sentence: 'Die Stadt ist schön. / Staden är vacker.', from_language: 'german', to_language: 'swedish', difficulty: 2 },
  { word: 'Nacht', translation: 'natt', example_sentence: 'Gute Nacht! / God natt!', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Tür', translation: 'dörr', example_sentence: 'Die Tür ist offen. / Dörren är öppen.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Brot', translation: 'bröd', example_sentence: 'Das Brot ist frisch. / Brödet är färskt.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'schön', translation: 'vacker', example_sentence: 'Das ist sehr schön. / Det är mycket vackert.', from_language: 'german', to_language: 'swedish', difficulty: 2 },
  { word: 'Zug', translation: 'tåg', example_sentence: 'Der Zug kommt an. / Tåget anländer.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'Liebe', translation: 'kärlek', example_sentence: 'Liebe ist schön. / Kärlek är vackert.', from_language: 'german', to_language: 'swedish', difficulty: 2 },
  { word: 'glücklich', translation: 'glad', example_sentence: 'Ich bin glücklich. / Jag är glad.', from_language: 'german', to_language: 'swedish', difficulty: 2 },
  { word: 'Essen', translation: 'mat', example_sentence: 'Das Essen ist lecker. / Maten är god.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
  { word: 'kalt', translation: 'kall', example_sentence: 'Das Wasser ist kalt. / Vattnet är kallt.', from_language: 'german', to_language: 'swedish', difficulty: 1 },
]

export const ALL_FLASHCARDS: SeedFlashcard[] = [
  ...enToDeCards,
  ...enToSvCards,
  ...deToSvCards,
  // Mirror cards (reversed pairs)
  ...enToDeCards.map(c => ({ ...c, word: c.translation, translation: c.word, from_language: c.to_language as Language, to_language: c.from_language as Language })),
  ...enToSvCards.map(c => ({ ...c, word: c.translation, translation: c.word, from_language: c.to_language as Language, to_language: c.from_language as Language })),
  ...deToSvCards.map(c => ({ ...c, word: c.translation, translation: c.word, from_language: c.to_language as Language, to_language: c.from_language as Language })),
]

// ─── Grammar exercises ────────────────────────────────────────────────────────
export const ALL_GRAMMAR_EXERCISES: SeedGrammarExercise[] = [
  // English → German
  {
    question: 'How do you say "I am hungry" in German?',
    options: ['Ich habe Hunger', 'Ich bin Hunger', 'Ich habe Durst', 'Mir ist kalt'],
    correct_answer: 'Ich habe Hunger',
    explanation: 'In German, you literally say "I have hunger" (Ich habe Hunger) rather than "I am hungry".',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'german',
  },
  {
    question: 'Which is the correct article for "Haus" (house)?',
    options: ['der Haus', 'die Haus', 'das Haus', 'ein Haus is correct but not das Haus'],
    correct_answer: 'das Haus',
    explanation: '"Haus" is a neuter noun in German, so it uses the article "das".',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'german',
  },
  {
    question: 'Complete: "Ich ___ ein Buch." (I am reading a book.)',
    options: ['lese', 'liest', 'lesen', 'lies'],
    correct_answer: 'lese',
    explanation: 'With "ich" (I), the verb "lesen" conjugates to "lese".',
    exercise_type: 'fill_blank',
    from_language: 'english',
    to_language: 'german',
  },
  {
    question: 'How do you say "Good morning" in German?',
    options: ['Guten Morgen', 'Guten Abend', 'Gute Nacht', 'Guten Tag'],
    correct_answer: 'Guten Morgen',
    explanation: '"Guten Morgen" means "Good morning" in German.',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'german',
  },
  {
    question: 'Which sentence is correct?',
    options: ['Ich gehe zu Schule', 'Ich gehe in die Schule', 'Ich gehe nach Schule', 'Ich gehe zur Schule'],
    correct_answer: 'Ich gehe zur Schule',
    explanation: '"Zur Schule gehen" (to the school) uses the contraction "zur" (zu + der).',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'german',
  },
  {
    question: 'Complete: "___ ist das?" "That is a dog."',
    options: ['Was', 'Wer', 'Wo', 'Wie'],
    correct_answer: 'Was',
    explanation: '"Was ist das?" means "What is that?" — "was" is the interrogative for things.',
    exercise_type: 'fill_blank',
    from_language: 'english',
    to_language: 'german',
  },
  {
    question: 'How do you say "Thank you very much" in German?',
    options: ['Danke sehr', 'Bitte schön', 'Vielen Dank', 'Herzlichen Dank'],
    correct_answer: 'Vielen Dank',
    explanation: '"Vielen Dank" literally means "many thanks" and is the most common way to say "thank you very much".',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'german',
  },
  {
    question: 'The plural of "das Kind" (child) is:',
    options: ['die Kinds', 'die Kinde', 'die Kinder', 'die Kindere'],
    correct_answer: 'die Kinder',
    explanation: 'German plurals are irregular. "Kind" becomes "Kinder" — the suffix "-er" is added.',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'german',
  },
  {
    question: 'Complete: "Wo ___ du?" (Where do you live?)',
    options: ['wohnst', 'wohnen', 'wohne', 'wohnt'],
    correct_answer: 'wohnst',
    explanation: 'With "du" (you informal), verbs take the "-st" ending: "wohnst".',
    exercise_type: 'fill_blank',
    from_language: 'english',
    to_language: 'german',
  },
  {
    question: 'How do you say "I don\'t understand" in German?',
    options: ['Ich verstehe nicht', 'Ich nicht verstehe', 'Ich verstehe kein', 'Ich keine Verstehe'],
    correct_answer: 'Ich verstehe nicht',
    explanation: 'Negation with "nicht" usually comes at the end of the sentence: "Ich verstehe nicht."',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'german',
  },

  // English → Swedish
  {
    question: 'How do you say "My name is..." in Swedish?',
    options: ['Jag heter...', 'Mitt namn är...', 'Jag är...', 'Jag kallas...'],
    correct_answer: 'Jag heter...',
    explanation: '"Jag heter" literally means "I am called" and is the natural way to introduce yourself in Swedish.',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'swedish',
  },
  {
    question: 'Which is correct for "a cat" in Swedish?',
    options: ['en katt', 'ett katt', 'den katt', 'det katt'],
    correct_answer: 'en katt',
    explanation: 'Swedish has two genders: "en" (common) and "ett" (neuter). "Katt" is common gender, so it uses "en".',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'swedish',
  },
  {
    question: 'Complete: "Jag ___ kaffe." (I drink coffee.)',
    options: ['dricker', 'dricka', 'drack', 'drucket'],
    correct_answer: 'dricker',
    explanation: '"Dricka" (to drink) in present tense is "dricker" for all persons.',
    exercise_type: 'fill_blank',
    from_language: 'english',
    to_language: 'swedish',
  },
  {
    question: 'How do you say "How are you?" in Swedish?',
    options: ['Hur mår du?', 'Hur är du?', 'Vad mår du?', 'Hur har du det?'],
    correct_answer: 'Hur mår du?',
    explanation: '"Hur mår du?" is the standard informal way to ask how someone is doing.',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'swedish',
  },
  {
    question: 'The definite form of "hus" (house) is:',
    options: ['husen', 'huset', 'husit', 'huse'],
    correct_answer: 'huset',
    explanation: 'Swedish adds a suffix for "the". Neuter words ("ett" words) like "hus" become "huset" (the house).',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'swedish',
  },
  {
    question: 'Complete: "Var bor ___?" (Where do you live?)',
    options: ['du', 'dig', 'din', 'ditt'],
    correct_answer: 'du',
    explanation: '"Du" is the subject form (nominative) used as the subject of a question.',
    exercise_type: 'fill_blank',
    from_language: 'english',
    to_language: 'swedish',
  },
  {
    question: 'How do you say "Please" in Swedish?',
    options: ['Tack', 'Varsågod', 'Snälla', 'Förlåt'],
    correct_answer: 'Snälla',
    explanation: '"Snälla" is used when making a request (please). "Varsågod" means "here you go / you\'re welcome".',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'swedish',
  },
  {
    question: 'Which sentence means "I like music"?',
    options: ['Jag tycker om musik', 'Jag gillar musik', 'Jag älskar musik', 'Both A and B are correct'],
    correct_answer: 'Both A and B are correct',
    explanation: 'Both "tycker om" and "gillar" mean "like". "Älskar" means "love" — a bit stronger!',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'swedish',
  },
  {
    question: 'Complete: "Det ___ kallt idag." (It is cold today.)',
    options: ['är', 'ha', 'bli', 'var'],
    correct_answer: 'är',
    explanation: '"Är" is the present tense of "vara" (to be). "Det är kallt" = "It is cold".',
    exercise_type: 'fill_blank',
    from_language: 'english',
    to_language: 'swedish',
  },
  {
    question: 'How do you count 1-3 in Swedish?',
    options: ['en, två, tre', 'ein, zwei, drei', 'un, deux, trois', 'one, two, three'],
    correct_answer: 'en, två, tre',
    explanation: 'Swedish numbers 1-3 are "en/ett" (1), "två" (2), "tre" (3).',
    exercise_type: 'multiple_choice',
    from_language: 'english',
    to_language: 'swedish',
  },

  // German → Swedish
  {
    question: '"Ich bin müde" in Swedish is:',
    options: ['Jag är trött', 'Jag är tråkig', 'Jag är ledsen', 'Jag är sjuk'],
    correct_answer: 'Jag är trött',
    explanation: '"Müde" (tired in German) translates to "trött" in Swedish.',
    exercise_type: 'multiple_choice',
    from_language: 'german',
    to_language: 'swedish',
  },
  {
    question: 'Complete in Swedish: "___ heter du?" corresponds to "Wie heißt du?"',
    options: ['Vad', 'Hur', 'Var', 'Vem'],
    correct_answer: 'Vad',
    explanation: '"Vad heter du?" uses "vad" (what) — asking for your name.',
    exercise_type: 'fill_blank',
    from_language: 'german',
    to_language: 'swedish',
  },
  {
    question: '"Ich spreche Deutsch" in Swedish is:',
    options: ['Jag talar tyska', 'Jag pratar German', 'Jag säger tyska', 'Jag talar Deutsch'],
    correct_answer: 'Jag talar tyska',
    explanation: '"Tala" (speak) and "tyska" (German/German language) are the Swedish equivalents.',
    exercise_type: 'multiple_choice',
    from_language: 'german',
    to_language: 'swedish',
  },
  {
    question: 'The Swedish word for "danke" (thank you) is:',
    options: ['tack', 'snälla', 'varsågod', 'hej'],
    correct_answer: 'tack',
    explanation: '"Tack" is the Swedish word for "thank you" — very similar feel to "danke"!',
    exercise_type: 'multiple_choice',
    from_language: 'german',
    to_language: 'swedish',
  },
  {
    question: 'Complete: "Jag ___ till affären." corresponds to "Ich gehe zum Laden."',
    options: ['går', 'springer', 'kör', 'flyger'],
    correct_answer: 'går',
    explanation: '"Gå" means "to walk/go" in Swedish, just like "gehen" in German.',
    exercise_type: 'fill_blank',
    from_language: 'german',
    to_language: 'swedish',
  },
]

// Return flashcards relevant for a given language pair
export function getFlashcardsForPair(nativeLang: Language, learningLang: Language): SeedFlashcard[] {
  return ALL_FLASHCARDS.filter(
    c => c.from_language === nativeLang && c.to_language === learningLang
  )
}

export function getGrammarForPair(nativeLang: Language, learningLang: Language): SeedGrammarExercise[] {
  return ALL_GRAMMAR_EXERCISES.filter(
    e => e.from_language === nativeLang && e.to_language === learningLang
  )
}
