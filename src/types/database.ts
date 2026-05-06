export type Language = 'german' | 'english' | 'swedish'

export type ProfileRow = {
  id: string
  user_id: string
  native_language: Language
  learning_languages: Language[]
  level: number
  xp: number
  streak_count: number
  last_active_date: string | null
  created_at: string
  updated_at: string
}

export type FlashcardRow = {
  id: string
  word: string
  translation: string
  example_sentence: string
  from_language: Language
  to_language: Language
  difficulty: number
  created_at: string
}

export type GrammarExerciseRow = {
  id: string
  question: string
  options: string[]
  correct_answer: string
  explanation: string
  exercise_type: 'multiple_choice' | 'fill_blank'
  from_language: Language
  to_language: Language
  created_at: string
}

export type UserProgressRow = {
  id: string
  user_id: string
  item_id: string
  item_type: 'flashcard' | 'grammar'
  status: 'known' | 'learning' | 'new'
  last_seen: string
  next_review: string
  created_at: string
}

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow
        Insert: {
          id?: string
          user_id: string
          native_language: Language
          learning_languages: Language[]
          level?: number
          xp?: number
          streak_count?: number
          last_active_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          native_language?: Language
          learning_languages?: Language[]
          level?: number
          xp?: number
          streak_count?: number
          last_active_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      flashcards: {
        Row: FlashcardRow
        Insert: {
          id?: string
          word: string
          translation: string
          example_sentence?: string
          from_language: Language
          to_language: Language
          difficulty?: number
          created_at?: string
        }
        Update: {
          id?: string
          word?: string
          translation?: string
          example_sentence?: string
          from_language?: Language
          to_language?: Language
          difficulty?: number
        }
        Relationships: []
      }
      grammar_exercises: {
        Row: GrammarExerciseRow
        Insert: {
          id?: string
          question: string
          options?: string[]
          correct_answer: string
          explanation?: string
          exercise_type: 'multiple_choice' | 'fill_blank'
          from_language: Language
          to_language: Language
          created_at?: string
        }
        Update: {
          id?: string
          question?: string
          options?: string[]
          correct_answer?: string
          explanation?: string
          exercise_type?: 'multiple_choice' | 'fill_blank'
          from_language?: Language
          to_language?: Language
        }
        Relationships: []
      }
      user_progress: {
        Row: UserProgressRow
        Insert: {
          id?: string
          user_id: string
          item_id: string
          item_type: 'flashcard' | 'grammar'
          status?: 'known' | 'learning' | 'new'
          last_seen?: string
          next_review?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          item_id?: string
          item_type?: 'flashcard' | 'grammar'
          status?: 'known' | 'learning' | 'new'
          last_seen?: string
          next_review?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

// Convenience aliases
export type Profile = ProfileRow
export type Flashcard = FlashcardRow
export type GrammarExercise = GrammarExerciseRow
export type UserProgress = UserProgressRow

export const XP_THRESHOLDS = [0, 100, 250, 500, 900, 1400, 2100, 3000, 4200, 6000]

export function getLevel(xp: number): number {
  let level = 1
  for (let i = 0; i < XP_THRESHOLDS.length; i++) {
    if (xp >= XP_THRESHOLDS[i]) level = i + 1
    else break
  }
  return level
}

export function getXpForNextLevel(level: number): number {
  return XP_THRESHOLDS[level] ?? XP_THRESHOLDS[XP_THRESHOLDS.length - 1]
}

export function getXpForCurrentLevel(level: number): number {
  return XP_THRESHOLDS[level - 1] ?? 0
}

export const LANGUAGE_NAMES: Record<Language, string> = {
  german: 'German',
  english: 'English',
  swedish: 'Swedish',
}

export const LANGUAGE_FLAGS: Record<Language, string> = {
  german: '🇩🇪',
  english: '🇬🇧',
  swedish: '🇸🇪',
}
