import { motion } from 'framer-motion'
import GlassCard from '../../../components/common/GlassCard'
import { LightBulbIcon } from '@heroicons/react/24/outline'

const ReflectionCard = ({ aiSeen, innerSignal, followQuestion, summary }) => {
  return (
    <GlassCard className="p-6 md:p-8">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-amber-100 mb-3">
            我看见了：
          </h3>
          <p className="text-slate-300 leading-relaxed">
            {aiSeen}
          </p>
        </div>

        <div className="p-4 bg-slate-800/30 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-emerald-400/80 uppercase tracking-wider">内在信号</span>
          </div>
          <p className="text-slate-200 text-sm leading-relaxed">
            {innerSignal}
          </p>
        </div>

        <div className="border-l-2 border-amber-500/40 pl-4">
          <div className="flex items-center gap-2 mb-2">
            <LightBulbIcon className="w-4 h-4 text-amber-300/60" />
            <span className="text-xs text-amber-300/80 uppercase tracking-wider">给你的一个小问题</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed italic">
            {followQuestion}
          </p>
        </div>

        <div className="pt-4 border-t border-white/5">
          <p className="text-slate-400 text-sm leading-relaxed">
            {summary}
          </p>
        </div>
      </div>
    </GlassCard>
  )
}

export default ReflectionCard
