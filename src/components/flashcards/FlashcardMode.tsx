import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../../lib/supabase'
import type { Flashcard, Language, Profile } from '../../types/database'
import { LANGUAGE_FLAGS, LANGUAGE_NAMES } from '../../types/database'
import { getFlashcardsForPair } from '../../data/seed'

interface FlashcardModeProps {
  profile: Profile
  learningLanguage: Language
  onBack: () => void
  onXpGained: (amount: number) => void
}

interface CardState {
  card: Flashcard
  status: 'new' | 'learning' | 'known'
}

type Phase = 'study' | 'quiz'

export function FlashcardMode({ profile, learningLanguage, onBack, onXpGained }: FlashcardModeProps) {
  const [cards, setCards] = useState<CardState[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [phase, setPhase] = useState<Phase>('study')
  const [flipped, setFlipped] = useState(false)
  const [loading, setLoading] = useState(true)
  const [sessionComplete, setSessionComplete] = useState(false)
  const [stats, setStats] = useState({ known: 0, learning: 0 })
  const [xpEarned, setXpEarned] = useState(0)

  const loadCards = useCallback(async () => {
    setLoading(true)
    const seed = getFlashcardsForPair(profile.native_language, learningLanguage)
    if (seed.length === 0) {
      setCards([])
      setLoading(false)
      return
    }

    const { data: dbCards } = await supabase
      .from('flashcards')
      .select('*')
      .eq('from_language', profile.native_language)
      .eq('to_language', learningLanguage)
      .limit(20)

    const sourceCards: Flashcard[] = (dbCards && dbCards.length > 0) ? dbCards : seed.map((s, i) => ({
      id: `seed-${i}`,
      ...s,
      created_at: new Date().toISOString(),
    }))

    const { data: progressData } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', profile.user_id)
      .eq('item_type', 'flashcard')

    const progressMap = new Map(progressData?.map(p => [p.item_id, p]) ?? [])

    const now = new Date()
    const prioritized = sourceCards
      .map(card => {
        const prog = progressMap.get(card.id)
        const status = prog?.status ?? 'new'
        const nextReview = prog?.next_review ? new Date(prog.next_review) : new Date(0)
        return { card, status: status as 'new' | 'learning' | 'known', nextReview }
      })
      .filter(({ status, nextReview }) => status !== 'known' || nextReview <= now)
      .sort((a, b) => ({ learning: 0, new: 1, known: 2 }[a.status] - { learning: 0, new: 1, known: 2 }[b.status]))
      .slice(0, 15)

    setCards(prioritized.map(({ card, status }) => ({ card, status })))
    setCurrentIdx(0)
    setPhase('study')
    setFlipped(false)
    setLoading(false)
  }, [profile.native_language, profile.user_id, learningLanguage])

  useEffect(() => { loadCards() }, [loadCards])

  const handleStudyNext = () => {
    const next = currentIdx + 1
    if (next >= cards.length) {
      // All cards studied — start quiz round
      setCurrentIdx(0)
      setPhase('quiz')
      setFlipped(false)
    } else {
      setCurrentIdx(next)
    }
  }

  const handleAnswer = async (isKnown: boolean) => {
    const current = cards[currentIdx]
    if (!current) return

    const newStatus: 'known' | 'learning' = isKnown ? 'known' : 'learning'
    const nextReview = new Date()
    if (isKnown) nextReview.setDate(nextReview.getDate() + 3)
    else nextReview.setMinutes(nextReview.getMinutes() + 10)

    if (!current.card.id.startsWith('seed-')) {
      await supabase.from('user_progress').upsert({
        user_id: profile.user_id,
        item_id: current.card.id,
        item_type: 'flashcard',
        status: newStatus,
        last_seen: new Date().toISOString(),
        next_review: nextReview.toISOString(),
      }, { onConflict: 'user_id,item_id' })
    }

    const xp = 10
    setXpEarned(prev => prev + xp)
    onXpGained(xp)
    setStats(prev => ({
      known: isKnown ? prev.known + 1 : prev.known,
      learning: !isKnown ? prev.learning + 1 : prev.learning,
    }))

    const next = currentIdx + 1
    if (next >= cards.length) setSessionComplete(true)
    else { setCurrentIdx(next); setFlipped(false) }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50 flex items-center justify-center">
        <div className="text-violet-400 font-bold animate-pulse">Loading cards...</div>
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <ScreenWrapper onBack={onBack} phase={phase} language={learningLanguage}>
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-black text-gray-800 mb-2">All caught up!</h2>
          <p className="text-gray-400 font-semibold">No cards due for review. Come back later!</p>
          <button onClick={onBack} className="mt-6 px-6 py-3 bg-violet-600 text-white font-black rounded-2xl">
            Back to Dashboard
          </button>
        </div>
      </ScreenWrapper>
    )
  }

  if (sessionComplete) {
    return (
      <ScreenWrapper onBack={onBack} phase={phase} language={learningLanguage}>
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="text-6xl mb-4 animate-bounce-in">🏆</div>
          <h2 className="text-2xl font-black text-gray-800 mb-2">Session complete!</h2>
          <div className="flex gap-4 my-6">
            <div className="bg-green-50 rounded-2xl px-6 py-4">
              <p className="text-3xl font-black text-green-500">{stats.known}</p>
              <p className="text-xs font-bold text-green-400">Got it!</p>
            </div>
            <div className="bg-orange-50 rounded-2xl px-6 py-4">
              <p className="text-3xl font-black text-orange-400">{stats.learning}</p>
              <p className="text-xs font-bold text-orange-300">Still learning</p>
            </div>
            <div className="bg-violet-50 rounded-2xl px-6 py-4">
              <p className="text-3xl font-black text-violet-500">+{xpEarned}</p>
              <p className="text-xs font-bold text-violet-400">XP earned</p>
            </div>
          </div>
          <button onClick={onBack} className="px-8 py-3.5 bg-violet-600 text-white font-black rounded-2xl shadow-md hover:bg-violet-700 transition-all">
            Back to Dashboard
          </button>
        </div>
      </ScreenWrapper>
    )
  }

  const current = cards[currentIdx]

  // ── STUDY PHASE ──────────────────────────────────────────────────────────
  if (phase === 'study') {
    return (
      <ScreenWrapper onBack={onBack} phase={phase} language={learningLanguage}>
        <div className="px-6 pt-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-gray-400">{currentIdx + 1} / {cards.length}</span>
            <div className="flex-1 bg-violet-100 rounded-full h-2">
              <div
                className="bg-violet-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / cards.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 py-4 gap-4">
          {/* Study card — both sides visible */}
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg overflow-hidden animate-burst">
            {/* Word side */}
            <div className="flex flex-col items-center justify-center p-8 border-b border-violet-50">
              <div className="text-3xl mb-3">{LANGUAGE_FLAGS[current.card.from_language]}</div>
              <p className="text-2xl font-black text-gray-800 text-center">{current.card.word}</p>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mt-2">
                {LANGUAGE_NAMES[current.card.from_language]}
              </p>
            </div>
            {/* Translation side */}
            <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-violet-500 to-purple-600">
              <div className="text-3xl mb-3">{LANGUAGE_FLAGS[current.card.to_language]}</div>
              <p className="text-xl font-black text-white text-center mb-3">{current.card.translation}</p>
              <p className="text-xs text-violet-200 font-semibold text-center leading-relaxed">
                {current.card.example_sentence}
              </p>
            </div>
          </div>

          <button
            onClick={handleStudyNext}
            className="w-full max-w-sm py-4 bg-violet-600 hover:bg-violet-700 active:scale-95 text-white font-black rounded-2xl shadow-md transition-all"
          >
            {currentIdx + 1 >= cards.length ? 'Start Quiz! 🎯' : 'Next →'}
          </button>
          <p className="text-xs text-gray-400 font-semibold">Study all cards, then quiz yourself</p>
        </div>
      </ScreenWrapper>
    )
  }

  // ── QUIZ PHASE ───────────────────────────────────────────────────────────
  return (
    <ScreenWrapper onBack={onBack} phase={phase} language={learningLanguage}>
      <div className="px-6 pt-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-gray-400">{currentIdx + 1} / {cards.length}</span>
          <div className="flex-1 bg-violet-100 rounded-full h-2">
            <div
              className="bg-violet-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentIdx / cards.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-4">
        <div className="card-3d w-full max-w-sm" style={{ height: '260px' }}>
          <div
            className={`card-inner w-full h-full cursor-pointer ${flipped ? 'flipped' : ''}`}
            onClick={() => setFlipped(f => !f)}
          >
            <div className="card-face bg-white rounded-3xl shadow-lg flex flex-col items-center justify-center p-8 select-none">
              <div className="text-4xl mb-4">{LANGUAGE_FLAGS[current.card.from_language]}</div>
              <p className="text-2xl font-black text-gray-800 text-center mb-2">{current.card.word}</p>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wide mt-auto">Tap to reveal</p>
            </div>
            <div className="card-face back bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl shadow-lg flex flex-col items-center justify-center p-8 select-none">
              <div className="text-4xl mb-4">{LANGUAGE_FLAGS[current.card.to_language]}</div>
              <p className="text-xl font-black text-white text-center mb-3">{current.card.translation}</p>
              <p className="text-xs text-violet-200 font-semibold text-center leading-relaxed px-2">
                {current.card.example_sentence}
              </p>
            </div>
          </div>
        </div>

        {flipped ? (
          <div className="flex gap-4 mt-8 w-full max-w-sm animate-burst">
            <button
              onClick={() => handleAnswer(false)}
              className="flex-1 py-4 bg-orange-100 hover:bg-orange-200 active:scale-95 text-orange-600 font-black rounded-2xl transition-all text-sm"
            >
              😅 Still learning
            </button>
            <button
              onClick={() => handleAnswer(true)}
              className="flex-1 py-4 bg-green-100 hover:bg-green-200 active:scale-95 text-green-600 font-black rounded-2xl transition-all text-sm"
            >
              ✅ Got it!
            </button>
          </div>
        ) : (
          <p className="mt-6 text-xs text-gray-400 font-semibold">Tap the card to flip it</p>
        )}
      </div>
    </ScreenWrapper>
  )
}

function ScreenWrapper({
  children, onBack, phase, language,
}: {
  children: React.ReactNode
  onBack: () => void
  phase: Phase
  language: Language
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50 flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-violet-50 text-violet-600 font-black hover:bg-violet-100 transition-colors"
          >
            ←
          </button>
          <span className="font-black text-gray-800">Flashcards</span>
          <span className={`text-xs font-black px-3 py-1 rounded-full ${
            phase === 'study'
              ? 'bg-blue-100 text-blue-600'
              : 'bg-violet-100 text-violet-600'
          }`}>
            {phase === 'study' ? '📖 Study' : '🎯 Quiz'}
          </span>
          <span className="ml-auto text-sm font-bold text-gray-400">
            {LANGUAGE_FLAGS[language]} {LANGUAGE_NAMES[language]}
          </span>
        </div>
      </header>
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full">
        {children}
      </div>
    </div>
  )
}
