import { getXpProgress } from '../../hooks/useProfile'

interface XPBarProps {
  xp: number
  compact?: boolean
}

export function XPBar({ xp, compact }: XPBarProps) {
  const { level, progress, current, needed } = getXpProgress(xp)

  return (
    <div className={compact ? 'flex items-center gap-2' : ''}>
      {!compact && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-black text-violet-600 uppercase tracking-wide">Level {level}</span>
          <span className="text-xs font-bold text-gray-400">{current} / {needed} XP</span>
        </div>
      )}
      {compact && (
        <span className="text-xs font-black text-violet-600 whitespace-nowrap">Lv.{level}</span>
      )}
      <div className={`bg-violet-100 rounded-full overflow-hidden ${compact ? 'flex-1 h-2' : 'h-3'}`}>
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-purple-400 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      {compact && (
        <span className="text-xs font-bold text-gray-400">{xp} XP</span>
      )}
    </div>
  )
}
