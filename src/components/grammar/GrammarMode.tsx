import { useState, useEffect, useCallback, useRef } from 'react'
import { supabase } from '../../lib/supabase'
import type { GrammarExercise, Language, Profile } from '../../types/database'
import { LANGUAGE_FLAGS, LANGUAGE_NAMES } from '../../types/database'
import { getGrammarForPair } from '../../data/seed'

interface GrammarModeProps {
  profile: Profile
  learningLanguage: Language
  onBack: () => void
  onXpGained: (amount: number) => void
}

type Phase = 'learn' | 'quiz'
type AnswerState = 'idle' | 'correct' | 'wrong'

export function GrammarMode({ profile, learningLanguage, onBack, onXpGained }: GrammarModeProps) {
  const [exercises, setExercises] = useState<GrammarExercise[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [phase, setPhase] = useState<Phase>('learn')
  const [selected, setSelected] = useState<string | null>(null)
  const [fillAnswer, setFillAnswer] = useState('')
  const [answerState, setAnswerState] = useState<AnswerState>('idle')
  const [loading, setLoading] = useState(true)
  const [sessionComplete, setSessionComplete] = useState(false)
  const [stats, setStats] = useState({ correct: 0, wrong: 0 })
  const [xpEarned, setXpEarned] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)

  const loadExercises = useCallback(async () => {
    setLoading(true)
    const seed = getGrammarForPair(profile.native_language, learningLanguage)

    const { data: dbExercises } = await supabase
      .from('grammar_exercises')
      .select('*')
      .eq('from_language', profile.native_language)
      .eq('to_language', learningLanguage)
      .limit(10)

    const source: GrammarExercise[] = (dbExercises && dbExercises.length > 0) ? dbExercises : seed.map((s, i) => ({
      id: `seed-${i}`,
      ...s,
      created_at: new Date().toISOString(),
    }))

    const shuffled = [...source].sort(() => Math.random() - 0.5).slice(0, 10)
    setExercises(shuffled)
    setCurrentIdx(0)
    setPhase('learn')
    setLoading(false)
  }, [profile.native_language, learningLanguage])

  useEffect(() => { loadExercises() }, [loadExercises])

  const current = exercises[currentIdx]

  const handleLearnNext = () => {
    const next = currentIdx + 1
    if (next >= exercises.length) {
      setCurrentIdx(0)
      setPhase('quiz')
      setSelected(null)
      setFillAnswer('')
      setAnswerState('idle')
    } else {
      setCurrentIdx(next)
    }
  }

  const checkAnswer = (answer: string) => {
    if (answerState !== 'idle') return
    const isCorrect = answer.trim().toLowerCase() === current.correct_answer.trim().toLowerCase()
    setSelected(answer)
    setAnswerState(isCorrect ? 'correct' : 'wrong')

    if (isCorrect) {
      setStats(p => ({ ...p, correct: p.correct + 1 }))
      setXpEarned(p => p + 15)
      onXpGained(15)
    } else {
      setStats(p => ({ ...p, wrong: p.wrong + 1 }))
      cardRef.current?.classList.add('animate-shake')
      setTimeout(() => cardRef.current?.classList.remove('animate-shake'), 600)
    }
  }

  const nextExercise = () => {
    const next = currentIdx + 1
    if (next >= exercises.length) setSessionComplete(true)
    else { setCurrentIdx(next); setSelected(null); setFillAnswer(''); setAnswerState('idle') }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50 flex items-center justify-center">
        <div className="text-pink-400 font-bold animate-pulse">Loading exercises...</div>
      </div>
    )
  }

  if (exercises.length === 0) {
    return (
      <ScreenWrapper onBack={onBack} phase="learn" language={learningLanguage}>
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="text-6xl mb-4">😅</div>
          <h2 className="text-2xl font-black text-gray-800 mb-2">No exercises yet!</h2>
          <p className="text-gray-400 font-semibold">Grammar exercises for this pair coming soon.</p>
          <button onClick={onBack} className="mt-6 px-6 py-3 bg-pink-600 text-white font-black rounded-2xl">
            Back to Dashboard
          </button>
        </div>
      </ScreenWrapper>
    )
  }

  if (sessionComplete) {
    const accuracy = Math.round((stats.correct / (stats.correct + stats.wrong)) * 100)
    return (
      <ScreenWrapper onBack={onBack} phase={phase} language={learningLanguage}>
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="text-6xl mb-4 animate-bounce-in">
            {accuracy >= 80 ? '🌟' : accuracy >= 50 ? '👍' : '💪'}
          </div>
          <h2 className="text-2xl font-black text-gray-800 mb-1">Session complete!</h2>
          <p className="text-gray-400 font-semibold mb-6">{accuracy}% accuracy</p>
          <div className="flex gap-4 mb-8">
            <div className="bg-green-50 rounded-2xl px-6 py-4">
              <p className="text-3xl font-black text-green-500">{stats.correct}</p>
              <p className="text-xs font-bold text-green-400">Correct</p>
            </div>
            <div className="bg-red-50 rounded-2xl px-6 py-4">
              <p className="text-3xl font-black text-red-400">{stats.wrong}</p>
              <p className="text-xs font-bold text-red-300">Wrong</p>
            </div>
            <div className="bg-pink-50 rounded-2xl px-6 py-4">
              <p className="text-3xl font-black text-pink-500">+{xpEarned}</p>
              <p className="text-xs font-bold text-pink-400">XP earned</p>
            </div>
          </div>
          <button onClick={onBack} className="px-8 py-3.5 bg-pink-600 text-white font-black rounded-2xl shadow-md hover:bg-pink-700 transition-all">
            Back to Dashboard
          </button>
        </div>
      </ScreenWrapper>
    )
  }

  // ── LEARN PHASE ──────────────────────────────────────────────────────────
  if (phase === 'learn') {
    return (
      <ScreenWrapper onBack={onBack} phase={phase} language={learningLanguage}>
        <div className="px-6 pt-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-gray-400">{currentIdx + 1} / {exercises.length}</span>
            <div className="flex-1 bg-pink-100 rounded-full h-2">
              <div
                className="bg-pink-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / exercises.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col px-6 py-4 gap-4">
          {/* Question */}
          <div className="bg-white rounded-3xl shadow-sm p-6 animate-burst">
            <p className="text-xs font-black text-gray-400 uppercase tracking-wide mb-3">Question</p>
            <p className="text-lg font-black text-gray-800 leading-snug">{current.question}</p>
          </div>

          {/* Answer revealed */}
          <div className="bg-green-50 border-2 border-green-200 rounded-3xl p-6">
            <p className="text-xs font-black text-green-500 uppercase tracking-wide mb-2">✅ Answer</p>
            <p className="text-xl font-black text-green-700">{current.correct_answer}</p>
          </div>

          {/* Explanation */}
          <div className="bg-blue-50 border border-blue-100 rounded-3xl p-5">
            <p className="text-xs font-black text-blue-500 uppercase tracking-wide mb-2">💡 Why?</p>
            <p className="text-sm font-semibold text-gray-700 leading-relaxed">{current.explanation}</p>
          </div>

          {/* All options shown for context */}
          {current.exercise_type === 'multiple_choice' && (
            <div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-wide mb-2 px-1">All options</p>
              <div className="space-y-2">
                {current.options.map(opt => (
                  <div
                    key={opt}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold ${
                      opt === current.correct_answer
                        ? 'bg-green-100 text-green-700 font-black'
                        : 'bg-gray-50 text-gray-400'
                    }`}
                  >
                    {opt === current.correct_answer ? '✓ ' : ''}
                    {opt}
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleLearnNext}
            className="w-full py-4 bg-pink-600 hover:bg-pink-700 active:scale-95 text-white font-black rounded-2xl shadow-md transition-all mt-auto"
          >
            {currentIdx + 1 >= exercises.length ? 'Start Quiz! 🎯' : 'Got it →'}
          </button>
        </div>
      </ScreenWrapper>
    )
  }

  // ── QUIZ PHASE ───────────────────────────────────────────────────────────
  return (
    <ScreenWrapper onBack={onBack} phase={phase} language={learningLanguage}>
      <div className="px-6 pt-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-gray-400">{currentIdx + 1} / {exercises.length}</span>
          <div className="flex-1 bg-pink-100 rounded-full h-2">
            <div
              className="bg-pink-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentIdx / exercises.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col px-6 py-4" ref={cardRef}>
        <div className="bg-white rounded-3xl shadow-sm p-6 mb-4">
          <span className="text-xs font-black text-pink-500 uppercase tracking-wide bg-pink-50 px-3 py-1 rounded-full">
            {current.exercise_type === 'fill_blank' ? '✏️ Fill in the blank' : '🎯 Multiple choice'}
          </span>
          <p className="text-lg font-black text-gray-800 leading-snug mt-4">{current.question}</p>
        </div>

        {current.exercise_type === 'multiple_choice' ? (
          <div className="space-y-3">
            {current.options.map(option => {
              let style = 'border-2 border-gray-100 bg-white text-gray-700 hover:border-pink-200'
              if (answerState !== 'idle') {
                if (option === current.correct_answer) style = 'border-2 border-green-400 bg-green-50 text-green-700'
                else if (option === selected) style = 'border-2 border-red-400 bg-red-50 text-red-700'
                else style = 'border-2 border-gray-100 bg-gray-50 text-gray-400'
              }
              return (
                <button
                  key={option}
                  onClick={() => checkAnswer(option)}
                  disabled={answerState !== 'idle'}
                  className={`w-full text-left px-5 py-4 rounded-2xl font-bold text-sm transition-all ${style}`}
                >
                  {option}
                  {answerState !== 'idle' && option === current.correct_answer && <span className="float-right text-green-500">✓</span>}
                  {answerState !== 'idle' && option === selected && option !== current.correct_answer && <span className="float-right text-red-500">✗</span>}
                </button>
              )
            })}
          </div>
        ) : (
          <div>
            <input
              type="text"
              value={fillAnswer}
              onChange={e => setFillAnswer(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && answerState === 'idle' && fillAnswer && checkAnswer(fillAnswer)}
              disabled={answerState !== 'idle'}
              placeholder="Type your answer..."
              className={`w-full px-5 py-4 rounded-2xl border-2 font-bold text-gray-700 focus:outline-none transition-colors ${
                answerState === 'correct' ? 'border-green-400 bg-green-50' :
                answerState === 'wrong' ? 'border-red-400 bg-red-50' :
                'border-gray-100 focus:border-pink-300'
              }`}
            />
            {answerState === 'idle' && (
              <button
                onClick={() => fillAnswer && checkAnswer(fillAnswer)}
                disabled={!fillAnswer}
                className="w-full mt-3 py-4 bg-pink-600 hover:bg-pink-700 disabled:opacity-40 text-white font-black rounded-2xl transition-all"
              >
                Check →
              </button>
            )}
          </div>
        )}

        {answerState !== 'idle' && (
          <div className={`mt-4 rounded-2xl p-4 animate-burst ${
            answerState === 'correct' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
          }`}>
            <p className={`font-black mb-1 ${answerState === 'correct' ? 'text-green-600' : 'text-red-600'}`}>
              {answerState === 'correct' ? '🎉 Correct!' : `❌ Answer: ${current.correct_answer}`}
            </p>
            <p className="text-sm text-gray-600 font-semibold">{current.explanation}</p>
            <button
              onClick={nextExercise}
              className={`w-full mt-3 py-3 font-black rounded-xl text-white transition-all ${
                answerState === 'correct' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
              }`}
            >
              {currentIdx + 1 >= exercises.length ? 'Finish!' : 'Next →'}
            </button>
          </div>
        )}
      </div>
    </ScreenWrapper>
  )
}

function ScreenWrapper({ children, onBack, phase, language }: {
  children: React.ReactNode
  onBack: () => void
  phase: Phase
  language: Language
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50 flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-pink-50 text-pink-600 font-black hover:bg-pink-100 transition-colors"
          >
            ←
          </button>
          <span className="font-black text-gray-800">Grammar</span>
          <span className={`text-xs font-black px-3 py-1 rounded-full ${
            phase === 'learn' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'
          }`}>
            {phase === 'learn' ? '📖 Learn' : '🎯 Quiz'}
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
