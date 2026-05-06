import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import type { Language } from '../../types/database'
import { LANGUAGE_FLAGS, LANGUAGE_NAMES } from '../../types/database'
import { useAuth } from '../../hooks/useAuth'

const LANGUAGES: Language[] = ['english', 'german', 'swedish']

export function OnboardingPage({ onComplete }: { onComplete: () => void }) {
  const { user } = useAuth()
  const [step, setStep] = useState<1 | 2>(1)
  const [native, setNative] = useState<Language | null>(null)
  const [learning, setLearning] = useState<Language[]>([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const availableToLearn = LANGUAGES.filter(l => l !== native)

  const toggleLearning = (lang: Language) => {
    setLearning(prev =>
      prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
    )
  }

  const handleSave = async () => {
    if (!user || !native || learning.length === 0) return
    setSaving(true)
    setError('')

    const { error } = await supabase.from('profiles').insert({
      user_id: user.id,
      native_language: native,
      learning_languages: learning,
      level: 1,
      xp: 0,
      streak_count: 0,
      last_active_date: new Date().toISOString().split('T')[0],
    })

    if (error) {
      // Profile might already exist (retry on conflict)
      const { error: upsertError } = await supabase.from('profiles').upsert({
        user_id: user.id,
        native_language: native,
        learning_languages: learning,
      }, { onConflict: 'user_id' })
      if (upsertError) { setError(upsertError.message); setSaving(false); return }
    }

    setSaving(false)
    onComplete()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-violet-600 rounded-3xl shadow-lg mb-3">
            <span className="text-3xl">🦜</span>
          </div>
          <h1 className="text-3xl font-black text-violet-700">Let's set you up!</h1>
          <p className="text-violet-400 font-semibold mt-1">Step {step} of 2</p>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-violet-100 rounded-full h-2 mb-8">
          <div
            className="bg-violet-500 h-2 rounded-full transition-all duration-500"
            style={{ width: step === 1 ? '50%' : '100%' }}
          />
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">
          {step === 1 && (
            <>
              <h2 className="text-xl font-black text-gray-800 mb-2">What's your native language?</h2>
              <p className="text-gray-400 text-sm font-semibold mb-6">We'll show you content in your language first.</p>
              <div className="space-y-3">
                {LANGUAGES.map(lang => (
                  <button
                    key={lang}
                    onClick={() => setNative(lang)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all font-bold ${
                      native === lang
                        ? 'border-violet-500 bg-violet-50 text-violet-700'
                        : 'border-gray-100 hover:border-violet-200 text-gray-600'
                    }`}
                  >
                    <span className="text-2xl">{LANGUAGE_FLAGS[lang]}</span>
                    <span>{LANGUAGE_NAMES[lang]}</span>
                    {native === lang && <span className="ml-auto text-violet-500">✓</span>}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStep(2)}
                disabled={!native}
                className="w-full mt-6 py-3.5 bg-violet-600 hover:bg-violet-700 active:scale-95 disabled:opacity-40 text-white font-black rounded-xl shadow-md transition-all"
              >
                Continue →
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-xl font-black text-gray-800 mb-2">What do you want to learn?</h2>
              <p className="text-gray-400 text-sm font-semibold mb-6">Pick one or both — you can always change later.</p>
              <div className="space-y-3">
                {availableToLearn.map(lang => (
                  <button
                    key={lang}
                    onClick={() => toggleLearning(lang)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all font-bold ${
                      learning.includes(lang)
                        ? 'border-violet-500 bg-violet-50 text-violet-700'
                        : 'border-gray-100 hover:border-violet-200 text-gray-600'
                    }`}
                  >
                    <span className="text-2xl">{LANGUAGE_FLAGS[lang]}</span>
                    <span>{LANGUAGE_NAMES[lang]}</span>
                    {learning.includes(lang) && <span className="ml-auto text-violet-500">✓</span>}
                  </button>
                ))}
              </div>
              {error && (
                <div className="mt-3 bg-red-50 text-red-600 rounded-xl px-4 py-2 text-sm font-semibold">{error}</div>
              )}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="flex-none px-5 py-3.5 border-2 border-violet-200 text-violet-500 font-black rounded-xl hover:bg-violet-50 transition-all"
                >
                  ←
                </button>
                <button
                  onClick={handleSave}
                  disabled={learning.length === 0 || saving}
                  className="flex-1 py-3.5 bg-violet-600 hover:bg-violet-700 active:scale-95 disabled:opacity-40 text-white font-black rounded-xl shadow-md transition-all"
                >
                  {saving ? 'Saving...' : "Let's Go! 🚀"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
