import { motion } from 'framer-motion'
import GlassCard from '../../../components/common/GlassCard'
import ProgressBar from '../../../components/common/ProgressBar'
import TagCloud from '../../../components/common/TagCloud'

const ProgressSummaryCard = ({ currentDay, totalDays, currentStage, tags, isDemoMode = false }) => {
  const progress = (currentDay / totalDays) * 100

  return (
    <GlassCard className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-slate-400">总体进度</span>
        <span className="text-sm text-amber-300">
          {currentDay} / {totalDays}
        </span>
      </div>

      <ProgressBar progress={progress} className="mb-6" />

      <div className="grid grid-cols-3 gap-4 text-center mb-6">
        <div>
          <p className="text-2xl font-bold text-amber-300">{currentDay}</p>
          <p className="text-xs text-slate-500">已完成</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-300">{totalDays - currentDay}</p>
          <p className="text-xs text-slate-500">剩余天数</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-emerald-300">{totalDays}</p>
          <p className="text-xs text-slate-500">总天数</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">当前阶段</p>
        <p className="text-slate-200 font-medium">{currentStage}</p>
      </div>

      {tags && tags.length > 0 && (
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">浮现的主题</p>
          <TagCloud tags={tags} />
        </div>
      )}
    </GlassCard>
  )
}

export default ProgressSummaryCard
