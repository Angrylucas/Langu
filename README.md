# Lingos 🦜

A casual, fun language learning web app — Duolingo-inspired, but for German, English, and Swedish.

## Features

- **Auth** — Supabase email/password signup + login, language onboarding flow
- **Flashcards** — 3D card-flip with spaced repetition (Got it / Still learning)
- **Grammar** — Multiple choice and fill-in-the-blank with animated feedback
- **Listening** — Web Speech API playback + microphone pronunciation practice
- **Gamification** — XP, levels, and daily streak tracking
- **Responsive** — Mobile-first, playful Nunito font, smooth micro-animations

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS v4
- Supabase (Auth, Postgres, RLS)
- Cloudflare Pages

## Setup

1. Create a Supabase project and run `supabase/migrations/001_initial_schema.sql` in the SQL editor.
2. Copy `.env.example` to `.env` and fill in your Supabase URL and anon key:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
3. Install and run:
   ```bash
   npm install
   npm run dev
   ```

## Deploy to Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables in the Pages dashboard.

The `wrangler.toml` and `public/_redirects` are already configured for SPA routing.
