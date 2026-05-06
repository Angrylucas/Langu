-- ============================================================
-- Lingos – Initial Schema
-- Run this in your Supabase SQL editor (or via supabase db push)
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── profiles ────────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id               uuid primary key default uuid_generate_v4(),
  user_id          uuid unique not null references auth.users(id) on delete cascade,
  native_language  text not null check (native_language in ('german', 'english', 'swedish')),
  learning_languages text[] not null default '{}',
  level            integer not null default 1,
  xp               integer not null default 0,
  streak_count     integer not null default 0,
  last_active_date date,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = user_id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = user_id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = user_id);

-- ─── flashcards ──────────────────────────────────────────────────────────────
create table if not exists public.flashcards (
  id               uuid primary key default uuid_generate_v4(),
  word             text not null,
  translation      text not null,
  example_sentence text not null default '',
  from_language    text not null check (from_language in ('german', 'english', 'swedish')),
  to_language      text not null check (to_language in ('german', 'english', 'swedish')),
  difficulty       integer not null default 1 check (difficulty between 1 and 5),
  created_at       timestamptz not null default now()
);

alter table public.flashcards enable row level security;

create policy "Flashcards are publicly readable"
  on public.flashcards for select
  using (true);

-- ─── grammar_exercises ───────────────────────────────────────────────────────
create table if not exists public.grammar_exercises (
  id              uuid primary key default uuid_generate_v4(),
  question        text not null,
  options         text[] not null default '{}',
  correct_answer  text not null,
  explanation     text not null default '',
  exercise_type   text not null check (exercise_type in ('multiple_choice', 'fill_blank')),
  from_language   text not null check (from_language in ('german', 'english', 'swedish')),
  to_language     text not null check (to_language in ('german', 'english', 'swedish')),
  created_at      timestamptz not null default now()
);

alter table public.grammar_exercises enable row level security;

create policy "Grammar exercises are publicly readable"
  on public.grammar_exercises for select
  using (true);

-- ─── user_progress ───────────────────────────────────────────────────────────
create table if not exists public.user_progress (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  item_id     text not null,
  item_type   text not null check (item_type in ('flashcard', 'grammar')),
  status      text not null default 'new' check (status in ('known', 'learning', 'new')),
  last_seen   timestamptz not null default now(),
  next_review timestamptz not null default now(),
  created_at  timestamptz not null default now(),
  unique (user_id, item_id)
);

alter table public.user_progress enable row level security;

create policy "Users can manage own progress"
  on public.user_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ─── updated_at trigger ──────────────────────────────────────────────────────
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- ─── Seed: flashcards ─────────────────────────────────────────────────────────
insert into public.flashcards (word, translation, example_sentence, from_language, to_language, difficulty) values
-- English → German
('apple', 'der Apfel', 'I eat an apple every day. / Ich esse jeden Tag einen Apfel.', 'english', 'german', 1),
('house', 'das Haus', 'The house is big. / Das Haus ist groß.', 'english', 'german', 1),
('cat', 'die Katze', 'My cat is sleeping. / Meine Katze schläft.', 'english', 'german', 1),
('water', 'das Wasser', 'Can I have some water? / Kann ich etwas Wasser haben?', 'english', 'german', 1),
('book', 'das Buch', 'I am reading a book. / Ich lese ein Buch.', 'english', 'german', 1),
('friend', 'der Freund / die Freundin', 'She is my best friend. / Sie ist meine beste Freundin.', 'english', 'german', 2),
('school', 'die Schule', 'The school starts at 8 am. / Die Schule beginnt um 8 Uhr.', 'english', 'german', 1),
('dog', 'der Hund', 'The dog barks loudly. / Der Hund bellt laut.', 'english', 'german', 1),
('sun', 'die Sonne', 'The sun is shining today. / Die Sonne scheint heute.', 'english', 'german', 1),
('time', 'die Zeit', 'I don''t have time. / Ich habe keine Zeit.', 'english', 'german', 1),
('city', 'die Stadt', 'Berlin is a big city. / Berlin ist eine große Stadt.', 'english', 'german', 2),
('night', 'die Nacht', 'Good night! / Gute Nacht!', 'english', 'german', 1),
('door', 'die Tür', 'Please close the door. / Bitte schließe die Tür.', 'english', 'german', 1),
('bread', 'das Brot', 'I like fresh bread. / Ich mag frisches Brot.', 'english', 'german', 1),
('beautiful', 'schön', 'What a beautiful day! / Was für ein schöner Tag!', 'english', 'german', 2),
('train', 'der Zug', 'The train is late. / Der Zug hat Verspätung.', 'english', 'german', 2),
('love', 'die Liebe', 'Love is everywhere. / Liebe ist überall.', 'english', 'german', 1),
('happy', 'glücklich', 'I am very happy today. / Ich bin heute sehr glücklich.', 'english', 'german', 2),
('food', 'das Essen', 'German food is delicious. / Deutsches Essen ist lecker.', 'english', 'german', 1),
('cold', 'kalt', 'It is very cold outside. / Draußen ist es sehr kalt.', 'english', 'german', 1),
-- English → Swedish
('apple', 'äpple', 'I eat an apple. / Jag äter ett äpple.', 'english', 'swedish', 1),
('house', 'hus', 'The house is red. / Huset är rött.', 'english', 'swedish', 1),
('cat', 'katt', 'The cat is sleeping. / Katten sover.', 'english', 'swedish', 1),
('water', 'vatten', 'I drink water. / Jag dricker vatten.', 'english', 'swedish', 1),
('book', 'bok', 'She reads a book. / Hon läser en bok.', 'english', 'swedish', 1),
('friend', 'vän', 'He is my friend. / Han är min vän.', 'english', 'swedish', 1),
('school', 'skola', 'I go to school. / Jag går till skolan.', 'english', 'swedish', 1),
('dog', 'hund', 'The dog runs fast. / Hunden springer snabbt.', 'english', 'swedish', 1),
('sun', 'sol', 'The sun is bright. / Solen lyser starkt.', 'english', 'swedish', 1),
('time', 'tid', 'Time flies. / Tiden flyger.', 'english', 'swedish', 1),
-- German → Swedish
('Apfel', 'äpple', 'Ich esse einen Apfel. / Jag äter ett äpple.', 'german', 'swedish', 1),
('Haus', 'hus', 'Das Haus ist groß. / Huset är stort.', 'german', 'swedish', 1),
('Katze', 'katt', 'Die Katze schläft. / Katten sover.', 'german', 'swedish', 1),
('Wasser', 'vatten', 'Das Wasser ist kalt. / Vattnet är kallt.', 'german', 'swedish', 1),
('Buch', 'bok', 'Ich lese das Buch. / Jag läser boken.', 'german', 'swedish', 1),
('Freund', 'vän', 'Er ist mein Freund. / Han är min vän.', 'german', 'swedish', 1),
('Schule', 'skola', 'Die Schule beginnt früh. / Skolan börjar tidigt.', 'german', 'swedish', 1),
('Hund', 'hund', 'Der Hund bellt. / Hunden skäller.', 'german', 'swedish', 1),
('Sonne', 'sol', 'Die Sonne scheint. / Solen skiner.', 'german', 'swedish', 1),
('Zeit', 'tid', 'Ich habe keine Zeit. / Jag har ingen tid.', 'german', 'swedish', 1),
('Stadt', 'stad', 'Die Stadt ist schön. / Staden är vacker.', 'german', 'swedish', 2),
('Nacht', 'natt', 'Gute Nacht! / God natt!', 'german', 'swedish', 1),
('Tür', 'dörr', 'Die Tür ist offen. / Dörren är öppen.', 'german', 'swedish', 1),
('Brot', 'bröd', 'Das Brot ist frisch. / Brödet är färskt.', 'german', 'swedish', 1),
('schön', 'vacker', 'Das ist sehr schön. / Det är mycket vackert.', 'german', 'swedish', 2)
on conflict do nothing;

-- ─── Seed: grammar_exercises ─────────────────────────────────────────────────
insert into public.grammar_exercises (question, options, correct_answer, explanation, exercise_type, from_language, to_language) values
('How do you say "I am hungry" in German?',
  ARRAY['Ich habe Hunger', 'Ich bin Hunger', 'Ich habe Durst', 'Mir ist kalt'],
  'Ich habe Hunger',
  'In German, you literally say "I have hunger" (Ich habe Hunger) rather than "I am hungry".',
  'multiple_choice', 'english', 'german'),
('Which is the correct article for "Haus" (house)?',
  ARRAY['der Haus', 'die Haus', 'das Haus', 'ein Haus is correct but not das Haus'],
  'das Haus',
  '"Haus" is a neuter noun in German, so it uses the article "das".',
  'multiple_choice', 'english', 'german'),
('Complete: "Ich ___ ein Buch." (I am reading a book.)',
  ARRAY['lese', 'liest', 'lesen', 'lies'],
  'lese',
  'With "ich" (I), the verb "lesen" conjugates to "lese".',
  'fill_blank', 'english', 'german'),
('How do you say "Good morning" in German?',
  ARRAY['Guten Morgen', 'Guten Abend', 'Gute Nacht', 'Guten Tag'],
  'Guten Morgen',
  '"Guten Morgen" means "Good morning" in German.',
  'multiple_choice', 'english', 'german'),
('Which sentence is correct?',
  ARRAY['Ich gehe zu Schule', 'Ich gehe in die Schule', 'Ich gehe nach Schule', 'Ich gehe zur Schule'],
  'Ich gehe zur Schule',
  '"Zur Schule gehen" (to the school) uses the contraction "zur" (zu + der).',
  'multiple_choice', 'english', 'german'),
('Complete: "___ ist das?" "That is a dog."',
  ARRAY['Was', 'Wer', 'Wo', 'Wie'],
  'Was',
  '"Was ist das?" means "What is that?" — "was" is the interrogative for things.',
  'fill_blank', 'english', 'german'),
('How do you say "Thank you very much" in German?',
  ARRAY['Danke sehr', 'Bitte schön', 'Vielen Dank', 'Herzlichen Dank'],
  'Vielen Dank',
  '"Vielen Dank" literally means "many thanks" and is the most common way to say "thank you very much".',
  'multiple_choice', 'english', 'german'),
('The plural of "das Kind" (child) is:',
  ARRAY['die Kinds', 'die Kinde', 'die Kinder', 'die Kindere'],
  'die Kinder',
  'German plurals are irregular. "Kind" becomes "Kinder" — the suffix "-er" is added.',
  'multiple_choice', 'english', 'german'),
('Complete: "Wo ___ du?" (Where do you live?)',
  ARRAY['wohnst', 'wohnen', 'wohne', 'wohnt'],
  'wohnst',
  'With "du" (you informal), verbs take the "-st" ending: "wohnst".',
  'fill_blank', 'english', 'german'),
('How do you say "I don''t understand" in German?',
  ARRAY['Ich verstehe nicht', 'Ich nicht verstehe', 'Ich verstehe kein', 'Ich keine Verstehe'],
  'Ich verstehe nicht',
  'Negation with "nicht" usually comes at the end of the sentence: "Ich verstehe nicht."',
  'multiple_choice', 'english', 'german'),
-- English → Swedish exercises
('How do you say "My name is..." in Swedish?',
  ARRAY['Jag heter...', 'Mitt namn är...', 'Jag är...', 'Jag kallas...'],
  'Jag heter...',
  '"Jag heter" literally means "I am called" and is the natural way to introduce yourself in Swedish.',
  'multiple_choice', 'english', 'swedish'),
('Which is correct for "a cat" in Swedish?',
  ARRAY['en katt', 'ett katt', 'den katt', 'det katt'],
  'en katt',
  'Swedish has two genders: "en" (common) and "ett" (neuter). "Katt" is common gender, so it uses "en".',
  'multiple_choice', 'english', 'swedish'),
('Complete: "Jag ___ kaffe." (I drink coffee.)',
  ARRAY['dricker', 'dricka', 'drack', 'drucket'],
  'dricker',
  '"Dricka" (to drink) in present tense is "dricker" for all persons.',
  'fill_blank', 'english', 'swedish'),
('How do you say "How are you?" in Swedish?',
  ARRAY['Hur mår du?', 'Hur är du?', 'Vad mår du?', 'Hur har du det?'],
  'Hur mår du?',
  '"Hur mår du?" is the standard informal way to ask how someone is doing.',
  'multiple_choice', 'english', 'swedish'),
('The definite form of "hus" (house) is:',
  ARRAY['husen', 'huset', 'husit', 'huse'],
  'huset',
  'Swedish adds a suffix for "the". Neuter words ("ett" words) like "hus" become "huset" (the house).',
  'multiple_choice', 'english', 'swedish'),
-- German → Swedish exercises
('"Ich bin müde" in Swedish is:',
  ARRAY['Jag är trött', 'Jag är tråkig', 'Jag är ledsen', 'Jag är sjuk'],
  'Jag är trött',
  '"Müde" (tired in German) translates to "trött" in Swedish.',
  'multiple_choice', 'german', 'swedish'),
('"Ich spreche Deutsch" in Swedish is:',
  ARRAY['Jag talar tyska', 'Jag pratar German', 'Jag säger tyska', 'Jag talar Deutsch'],
  'Jag talar tyska',
  '"Tala" (speak) and "tyska" (German/German language) are the Swedish equivalents.',
  'multiple_choice', 'german', 'swedish'),
('The Swedish word for "danke" (thank you) is:',
  ARRAY['tack', 'snälla', 'varsågod', 'hej'],
  'tack',
  '"Tack" is the Swedish word for "thank you" — very similar feel to "danke"!',
  'multiple_choice', 'german', 'swedish')
on conflict do nothing;
