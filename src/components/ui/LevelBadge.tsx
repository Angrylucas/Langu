import { getXpProgress } from '../../hooks/useProfile'

const LEVEL_COLORS = [
  'from-gray-400 to-gray-300',
  'from-green-400 to-emerald-300',
  'from-blue-400 to-cyan-300',
  'from-violet-500 to-purple-400',
  'from-orange-400 to-yellow-300',
  'from-pink-500 to-rose-400',
  'from-red-500 to-orange-400',
  'from-yellow-400 to-amber-300',
  'from-teal-500 to-cyan-400',
  'from-indigo-600 to-violet-500',
]

export function LevelBadge({ xp }: { xp: number }) {
  const { level } = getXpProgress(xp)
  const colors = LEVEL_COLORS[Math.min(level - 1, LEVEL_COLORS.length - 1)]

  return (
    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${colors} shadow-md`}>
      <span className="text-white font-black text-lg">{level}</span>
    </div>
  )
}
