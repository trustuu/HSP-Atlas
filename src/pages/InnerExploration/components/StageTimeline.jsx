import { motion } from 'framer-motion'
import { CheckCircleIcon } from '@heroicons/react/24/outline'

const stages = [
  { id: 1, name: '第一天：找到平静', range: 'Day 1-5' },
  { id: 2, name: '看见情绪触发', range: 'Day 6-10' },
  { id: 3, name: '理解关系模式', range: 'Day 11-15' },
  { id: 4, name: '发现内在需要', range: 'Day 16-20' },
  { id: 5, name: '整合内在主题', range: 'Day 21-25' },
  { id: 6, name: '完成内在画像', range: 'Day 26-30' },
]

const StageTimeline = ({ currentDay = 30 }) => {
  const getStageStatus = (stageId) => {
    if (currentDay >= 30) return 'completed'
    const stageThreshold = (stageId - 1) * 5 + 5
    if (currentDay >= stageThreshold) return 'completed'
    if (currentDay >= stageThreshold - 5 && currentDay < stageThreshold) return 'current'
    return 'pending'
  }

  return (
    <div className="space-y-3">
      {stages.map((stage) => {
        const status = getStageStatus(stage.id)
        return (
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: stage.id * 0.1 }}
            className="flex items-center gap-4"
          >
            <div className="flex items-center gap-3 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                status === 'completed'
                  ? 'bg-emerald-900/50 text-emerald-300'
                  : status === 'current'
                  ? 'bg-amber-900/50 text-amber-300'
                  : 'bg-slate-800/50 text-slate-500'
              }`}>
                {status === 'completed' ? (
                  <CheckCircleIcon className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-medium">{stage.id}</span>
                )}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium transition-colors ${
                  status === 'completed'
                    ? 'text-emerald-200'
                    : status === 'current'
                    ? 'text-amber-200'
                    : 'text-slate-500'
                }`}>
                  {stage.name}
                </p>
              </div>
              <span className="text-xs text-slate-600 hidden sm:block">
                {stage.range}
              </span>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

export default StageTimeline
