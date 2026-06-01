import { motion } from 'framer-motion'
import GlassCard from '../../../components/common/GlassCard'

const typeStyles = {
  light: 'border-amber-300/15 bg-amber-950/10',
  clue: 'border-slate-300/10 bg-slate-950/30',
  try: 'border-emerald-300/15 bg-emerald-950/10',
  question: 'border-amber-300/20 bg-gradient-to-br from-amber-950/20 to-emerald-950/10',
}

const InsightModal = ({ insight, onClose }) => {
  if (!insight) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-2xl"
      >
        <div className="absolute -inset-8 rounded-full bg-amber-300/10 blur-3xl" />
        <GlassCard className="relative max-h-[82vh] overflow-y-auto p-5 md:p-7">
          <div className="mb-5">
            <p className="text-amber-300/60 text-xs tracking-[0.24em] mb-2">
              这里有几张小小的启示 · 第 {insight.version} 次
            </p>
            <h3 className="text-xl font-semibold text-amber-100">
              先把这些看见带回去
            </h3>
          </div>

          <div className="space-y-3">
            {insight.cards.map((card) => (
              <div
                key={`${insight.version}-${card.type}`}
                className={`rounded-2xl border p-4 ${typeStyles[card.type] || 'border-white/10 bg-white/5'}`}
              >
                <p className="text-amber-100 font-medium mb-2">{card.title}</p>
                <p className="text-slate-100/90 text-sm leading-relaxed">{card.content}</p>
              </div>
            ))}
          </div>

          <button
            onClick={onClose}
            className="w-full min-h-[46px] mt-6 px-6 py-3 bg-amber-700/80 hover:bg-amber-600 text-amber-50 font-medium rounded-2xl transition-colors"
          >
            我想再写一点
          </button>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}

export default InsightModal
