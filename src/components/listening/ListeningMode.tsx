import { useState, useEffect, useCallback, useRef } from 'react'
import type { Flashcard, Language, Profile } from '../../types/database'
import { LANGUAGE_FLAGS, LANGUAGE_NAMES } from '../../types/database'
import { getFlashcardsForPair } from '../../data/seed'
import { supabase } from '../../lib/supabase'

interface ListeningModeProps {
  profile: Profile
  learningLanguage: Language
  onBack: () => void
  onXpGained: (amount: number) => void
}

const LANG_BCP47: Record<Language, string> = {
  english: 'en-GB',
  german: 'de-DE',
  swedish: 'sv-SE',
}

export function ListeningMode({ profile, learningLanguage, onBack, onXpGained }: ListeningModeProps) {
  const [cards, setCards] = useState<Flashcard[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [loading, setLoading] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [matchResult, setMatchResult] = useState<'match' | 'mismatch' | null>(null)
  const [xpEarned, setXpEarned] = useState(0)
  const [sessionComplete, setSessionComplete] = useState(false)
  const [speechSupported] = useState(() => 'speechSynthesis' in window)
  const [recognitionSupported] = useState(() => 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null)
  const waveRef = useRef<HTMLDivElement>(null)

  const loadCards = useCallback(async () => {
    setLoading(true)
    const seed = getFlashcardsForPair(profile.native_language, learningLanguage)
    const { data: dbCards } = await supabase
      .from('flashcards')
      .select('*')
      .eq('from_language', profile.native_language)
      .eq('to_language', learningLanguage)
      .limit(10)

    const source: Flashcard[] = (dbCards && dbCards.length > 0) ? dbCards : seed.slice(0, 10).map((s, i) => ({
      id: `seed-${i}`,
      ...s,
      created_at: new Date().toISOString(),
    }))

    setCards(source)
    setCurrentIdx(0)
    setLoading(false)
  }, [profile.native_language, learningLanguage])

  useEffect(() => { loadCards() }, [loadCards])

  const speak = useCallback((text: string, lang: Language) => {
    if (!speechSupported) return
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = LANG_BCP47[lang]
    utter.rate = 0.85
    utter.pitch = 1
    utter.onstart = () => setIsPlaying(true)
    utter.onend = () => setIsPlaying(false)
    window.speechSynthesis.speak(utter)
  }, [speechSupported])

  const startRecording = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition
    if (!SR) return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition: any = new SR()
    recognition.lang = LANG_BCP47[learningLanguage]
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (e: any) => {
      const said = e.results[0][0].transcript
      setTranscript(said)
      const card = cards[currentIdx]
      const expected = card.translation.toLowerCase().replace(/[^a-zäöüàáâãåæçèéêëìíîïðñòóôõøùúûüýþÿ\s]/gi, '')
      const got = said.toLowerCase().replace(/[^a-zäöüàáâãåæçèéêëìíîïðñòóôõøùúûüýþÿ\s]/gi, '')
      setMatchResult(got.includes(expected) || expected.includes(got) ? 'match' : 'mismatch')
      setIsRecording(false)
    }
    recognition.onerror = () => setIsRecording(false)
    recognition.onend = () => setIsRecording(false)
    recognitionRef.current = recognition
    recognition.start()
    setIsRecording(true)
    setTranscript('')
    setMatchResult(null)
  }, [cards, currentIdx, learningLanguage])

  const stopRecording = () => {
    recognitionRef.current?.stop()
    setIsRecording(false)
  }

  const handleNext = () => {
    const xp = 12
    setXpEarned(p => p + xp)
    onXpGained(xp)
    setTranscript('')
    setMatchResult(null)
    const next = currentIdx + 1
    if (next >= cards.length) setSessionComplete(true)
    else { setCurrentIdx(next); setMatchResult(null) }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 flex items-center justify-center">
        <div className="text-sky-400 font-bold animate-pulse">Loading...</div>
      </div>
    )
  }

  if (sessionComplete) {
    return (
      <ScreenWrapper onBack={onBack} language={learningLanguage}>
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <div className="text-6xl mb-4 animate-bounce-in">🎙️</div>
          <h2 className="text-2xl font-black text-gray-800 mb-2">Listening session done!</h2>
          <div className="bg-sky-50 rounded-2xl px-8 py-4 my-4">
            <p className="text-3xl font-black text-sky-500">+{xpEarned}</p>
            <p className="text-xs font-bold text-sky-400">XP earned</p>
          </div>
          <button onClick={onBack} className="px-8 py-3.5 bg-sky-600 text-white font-black rounded-2xl shadow-md hover:bg-sky-700 transition-all">
            Back to Dashboard
          </button>
        </div>
      </ScreenWrapper>
    )
  }

  const current = cards[currentIdx]

  return (
    <ScreenWrapper onBack={onBack} language={learningLanguage}>
      {/* Progress */}
      <div className="px-6 pt-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-gray-400">{currentIdx + 1} / {cards.length}</span>
          <div className="flex-1 bg-sky-100 rounded-full h-2">
            <div
              className="bg-sky-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentIdx / cards.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center px-6 py-6 gap-5">
        {/* Word card */}
        <div className="w-full max-w-sm bg-white rounded-3xl shadow-sm p-8 text-center">
          <div className="text-4xl mb-3">{LANGUAGE_FLAGS[current.to_language]}</div>
          <p className="text-2xl font-black text-gray-800 mb-2">{current.translation}</p>
          <p className="text-sm text-gray-400 font-semibold">{current.word}</p>
          <p className="text-xs text-gray-300 mt-3 italic">{current.example_sentence}</p>
        </div>

        {/* Waveform / Play button */}
        <div className="w-full max-w-sm flex flex-col items-center gap-4">
          {/* Waveform visualization */}
          <div ref={waveRef} className="flex items-center gap-1 h-12">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className={`w-1.5 rounded-full bg-sky-400 origin-bottom waveform-bar ${isPlaying ? 'opacity-100' : 'opacity-30'}`}
                style={{
                  height: `${20 + Math.sin(i * 0.8) * 15 + Math.cos(i * 0.4) * 10}px`,
                  animationDelay: `${i * 0.04}s`,
                  animationPlayState: isPlaying ? 'running' : 'paused',
                }}
              />
            ))}
          </div>

          {/* Play button */}
          {speechSupported ? (
            <button
              onClick={() => speak(current.translation, current.to_language)}
              disabled={isPlaying}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-white transition-all ${
                isPlaying
                  ? 'bg-sky-400 opacity-80 cursor-wait'
                  : 'bg-sky-600 hover:bg-sky-700 active:scale-95 shadow-md'
              }`}
            >
              <span className="text-xl">{isPlaying ? '🔊' : '▶️'}</span>
              {isPlaying ? 'Playing...' : 'Listen'}
            </button>
          ) : (
            <div className="text-xs text-gray-400 font-semibold bg-gray-50 rounded-xl px-4 py-3">
              Speech synthesis not supported in this browser
            </div>
          )}
        </div>

        {/* Recording section */}
        <div className="w-full max-w-sm">
          <p className="text-xs font-black text-gray-400 uppercase tracking-wide text-center mb-3">
            Try saying it yourself
          </p>

          {recognitionSupported ? (
            <div className="space-y-3">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-black transition-all ${
                  isRecording
                    ? 'bg-red-100 text-red-600 border-2 border-red-300'
                    : 'bg-violet-50 text-violet-600 border-2 border-violet-200 hover:bg-violet-100'
                }`}
              >
                <span className="text-xl">{isRecording ? '⏹️' : '🎙️'}</span>
                {isRecording ? 'Stop Recording' : 'Start Recording'}
                {isRecording && (
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                )}
              </button>

              {transcript && (
                <div className={`rounded-2xl p-4 text-sm font-semibold animate-burst ${
                  matchResult === 'match'
                    ? 'bg-green-50 border border-green-200 text-green-700'
                    : matchResult === 'mismatch'
                    ? 'bg-orange-50 border border-orange-200 text-orange-700'
                    : 'bg-gray-50 border border-gray-200 text-gray-600'
                }`}>
                  <p className="font-black mb-1">
                    {matchResult === 'match' ? '🎉 Great pronunciation!' :
                     matchResult === 'mismatch' ? '🔁 You said:' : 'You said:'}
                  </p>
                  <p className="italic">"{transcript}"</p>
                  {matchResult === 'mismatch' && (
                    <p className="mt-1 text-gray-500">Expected: "{current.translation}"</p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="text-xs text-gray-400 font-semibold bg-gray-50 rounded-xl px-4 py-3 text-center">
              Speech recognition not available in this browser
            </div>
          )}
        </div>

        {/* Next button */}
        <button
          onClick={handleNext}
          className="w-full max-w-sm py-4 bg-sky-600 hover:bg-sky-700 active:scale-95 text-white font-black rounded-2xl shadow-md transition-all"
        >
          {currentIdx + 1 >= cards.length ? 'Finish Session 🏁' : 'Next Word →'}
        </button>
      </div>
    </ScreenWrapper>
  )
}

function ScreenWrapper({ children, onBack, language }: {
  children: React.ReactNode
  onBack: () => void
  language: Language
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-sky-50 text-sky-600 font-black hover:bg-sky-100 transition-colors"
          >
            ←
          </button>
          <span className="font-black text-gray-800">Listening</span>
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
