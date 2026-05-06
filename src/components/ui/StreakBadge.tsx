interface StreakBadgeProps {
  count: number
  compact?: boolean
}

export function StreakBadge({ count, compact }: StreakBadgeProps) {
  const isAlive = count > 0
  return (
    <div className={`flex items-center gap-1.5 ${compact ? '' : 'bg-orange-50 rounded-2xl px-4 py-3'}`}>
      <span className={`${isAlive ? 'animate-flame' : 'opacity-30'} ${compact ? 'text-lg' : 'text-3xl'}`}>🔥</span>
      <div>
        <span className={`font-black text-orange-500 ${compact ? 'text-sm' : 'text-2xl'}`}>{count}</span>
        {!compact && <p className="text-xs text-orange-300 font-bold">day streak</p>}
      </div>
    </div>
  )
}
