import { useState } from 'react'
import type { Profile, Language } from '../../types/database'
import { LANGUAGE_FLAGS, LANGUAGE_NAMES } from '../../types/database'
import { XPBar } from '../ui/XPBar'
import { StreakBadge } from '../ui/StreakBadge'
import { LevelBadge } from '../ui/LevelBadge'
import { useAuth } from '../../hooks/useAuth'

type Mode = 'flashcards' | 'grammar' | 'listening'

interface DashboardProps {
  profile: Profile
  onStartMode: (mode: Mode, language: Language) => void
}

const MODE_CONFIG = {
  flashcards: {
    icon: '🃏',
    label: 'Flashcards',
    desc: 'Flip cards, build vocab',
    color: 'from-violet-500 to-purple-600',
    xp: '+10 XP/card',
  },
  grammar: {
    icon: '✏️',
    label: 'Grammar',
    desc: 'Quizzes & fill-in-the-blank',
    color: 'from-pink-500 to-rose-500',
    xp: '+15 XP/exercise',
  },
  listening: {
    icon: '🔊',
    label: 'Listening',
    desc: 'Hear & speak it out loud',
    color: 'from-sky-500 to-blue-600',
    xp: '+12 XP/session',
  },
}

export function Dashboard({ profile, onStartMode }: DashboardProps) {
  const { signOut } = useAuth()
  const [activeLanguage, setActiveLanguage] = useState<Language>(
    profile.learning_languages[0]
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🦜</span>
            <span className="font-black text-violet-700 text-xl">Lingos</span>
          </div>
          <div className="flex items-center gap-3">
            <StreakBadge count={profile.streak_count} compact />
            <XPBar xp={profile.xp} compact />
            <button
              onClick={signOut}
              className="text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors ml-1"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Welcome + Stats */}
        <div className="bg-white rounded-3xl shadow-sm p-6">
          <div className="flex items-center gap-4">
            <LevelBadge xp={profile.xp} />
            <div className="flex-1 min-w-0">
              <h2 className="font-black text-gray-800 text-lg">Keep it up! 🎉</h2>
              <p className="text-gray-400 text-sm font-semibold">
                Learning: {profile.learning_languages.map(l => `${LANGUAGE_FLAGS[l]} ${LANGUAGE_NAMES[l]}`).join(' & ')}
              </p>
            </div>
            <StreakBadge count={profile.streak_count} />
          </div>
          <div className="mt-4">
            <XPBar xp={profile.xp} />
          </div>
        </div>

        {/* Language Switcher */}
        {profile.learning_languages.length > 1 && (
          <div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Learning now</p>
            <div className="flex gap-3">
              {profile.learning_languages.map(lang => (
                <button
                  key={lang}
                  onClick={() => setActiveLanguage(lang)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-bold border-2 transition-all ${
                    activeLanguage === lang
                      ? 'border-violet-500 bg-violet-50 text-violet-700 shadow-sm'
                      : 'border-gray-100 bg-white text-gray-500 hover:border-violet-200'
                  }`}
                >
                  <span className="text-xl">{LANGUAGE_FLAGS[lang]}</span>
                  <span className="text-sm">{LANGUAGE_NAMES[lang]}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Learning Modes */}
        <div>
          <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Start learning</p>
          <div className="space-y-3">
            {(Object.entries(MODE_CONFIG) as [Mode, typeof MODE_CONFIG[Mode]][]).map(([mode, cfg]) => (
              <button
                key={mode}
                onClick={() => onStartMode(mode, activeLanguage)}
                className="w-full flex items-center gap-4 bg-white rounded-2xl shadow-sm p-5 hover:shadow-md active:scale-98 transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cfg.color} flex items-center justify-center text-2xl shadow-sm group-hover:scale-105 transition-transform`}>
                  {cfg.icon}
                </div>
                <div className="flex-1 text-left">
                  <p className="font-black text-gray-800">{cfg.label}</p>
                  <p className="text-sm text-gray-400 font-semibold">{cfg.desc}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black text-violet-500 bg-violet-50 px-2 py-1 rounded-lg">{cfg.xp}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Daily Tip */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-4">
          <p className="text-xs font-black text-yellow-600 uppercase tracking-wide mb-1">💡 Daily Tip</p>
          <p className="text-sm font-semibold text-gray-600">
            Consistency beats intensity! Even 5 minutes a day keeps your streak alive and builds lasting memory.
          </p>
        </div>
      </div>
    </div>
  )
}
