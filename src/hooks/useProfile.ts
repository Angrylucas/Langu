import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Profile } from '../types/database'
import { getLevel, XP_THRESHOLDS } from '../types/database'

export function useProfile(userId: string | null) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = useCallback(async () => {
    if (!userId) { setProfile(null); setLoading(false); return }
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .single()
    setProfile(data)
    setLoading(false)
  }, [userId])

  useEffect(() => { fetchProfile() }, [fetchProfile])

  const updateStreak = useCallback(async () => {
    if (!profile) return
    const today = new Date().toISOString().split('T')[0]
    if (profile.last_active_date === today) return

    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    const newStreak = profile.last_active_date === yesterday ? profile.streak_count + 1 : 1

    const { data } = await supabase
      .from('profiles')
      .update({ streak_count: newStreak, last_active_date: today })
      .eq('user_id', profile.user_id)
      .select()
      .single()
    if (data) setProfile(data)
  }, [profile])

  const awardXp = useCallback(async (amount: number) => {
    if (!profile) return
    const newXp = profile.xp + amount
    const newLevel = getLevel(newXp)
    const { data } = await supabase
      .from('profiles')
      .update({ xp: newXp, level: newLevel })
      .eq('user_id', profile.user_id)
      .select()
      .single()
    if (data) setProfile(data)
    return { newXp, newLevel, leveledUp: newLevel > profile.level }
  }, [profile])

  return { profile, loading, refetch: fetchProfile, updateStreak, awardXp }
}

export function getXpProgress(xp: number) {
  const level = getLevel(xp)
  const currentFloor = XP_THRESHOLDS[level - 1] ?? 0
  const nextCeiling = XP_THRESHOLDS[level] ?? XP_THRESHOLDS[XP_THRESHOLDS.length - 1]
  const progress = Math.min(100, ((xp - currentFloor) / (nextCeiling - currentFloor)) * 100)
  return { level, progress, current: xp - currentFloor, needed: nextCeiling - currentFloor }
}
