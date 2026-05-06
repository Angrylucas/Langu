import { useState, useEffect } from 'react'
import { AuthProvider } from './components/auth/AuthProvider'
import { LoginPage } from './components/auth/LoginPage'
import { OnboardingPage } from './components/auth/OnboardingPage'
import { Dashboard } from './components/dashboard/Dashboard'
import { FlashcardMode } from './components/flashcards/FlashcardMode'
import { GrammarMode } from './components/grammar/GrammarMode'
import { ListeningMode } from './components/listening/ListeningMode'
import { useAuth } from './hooks/useAuth'
import { useProfile } from './hooks/useProfile'
import type { Language } from './types/database'

type Mode = 'flashcards' | 'grammar' | 'listening'
type Screen = 'dashboard' | Mode

function AppContent() {
  const { user, loading: authLoading } = useAuth()
  const { profile, loading: profileLoading, refetch, updateStreak, awardXp } = useProfile(user?.id ?? null)
  const [screen, setScreen] = useState<Screen>('dashboard')
  const [activeLang, setActiveLang] = useState<Language | null>(null)

  useEffect(() => {
    if (profile && screen === 'dashboard') {
      updateStreak()
    }
  }, [profile?.user_id]) // only run when profile first loads

  if (authLoading || (user && profileLoading)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-100 to-purple-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="text-5xl animate-bounce-in">🦜</div>
          <p className="text-violet-400 font-bold animate-pulse">Loading Lingos...</p>
        </div>
      </div>
    )
  }

  if (!user) return <LoginPage />

  if (!profile) {
    return <OnboardingPage onComplete={refetch} />
  }

  const handleStartMode = (mode: Mode, language: Language) => {
    setActiveLang(language)
    setScreen(mode)
  }

  const handleBack = () => {
    setScreen('dashboard')
    setActiveLang(null)
    refetch()
  }

  const handleXpGained = async (amount: number) => {
    await awardXp(amount)
  }

  if (screen === 'flashcards' && activeLang) {
    return (
      <FlashcardMode
        profile={profile}
        learningLanguage={activeLang}
        onBack={handleBack}
        onXpGained={handleXpGained}
      />
    )
  }

  if (screen === 'grammar' && activeLang) {
    return (
      <GrammarMode
        profile={profile}
        learningLanguage={activeLang}
        onBack={handleBack}
        onXpGained={handleXpGained}
      />
    )
  }

  if (screen === 'listening' && activeLang) {
    return (
      <ListeningMode
        profile={profile}
        learningLanguage={activeLang}
        onBack={handleBack}
        onXpGained={handleXpGained}
      />
    )
  }

  return (
    <Dashboard
      profile={profile}
      onStartMode={handleStartMode}
    />
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
