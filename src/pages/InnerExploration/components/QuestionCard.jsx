import { motion } from 'framer-motion'
import GlassCard from '../../../components/common/GlassCard'
import { QuestionMarkCircleIcon } from '@heroicons/react/24/outline'

const QuestionCard = ({ day, stage, question }) => {
  return (
    <GlassCard className="p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-sm text-amber-300 font-medium">第{day}天</span>
        <span className="w-1 h-1 rounded-full bg-slate-600"></span>
        <span className="text-sm text-emerald-400/80">{stage}</span>
      </div>

      <div className="mb-6">
        <p className="text-slate-400 text-sm mb-2">今天的问题：</p>
        <h3 className="text-xl text-slate-100 leading-relaxed">
          {question}
        </h3>
      </div>
    </GlassCard>
  )
}

export default QuestionCard
