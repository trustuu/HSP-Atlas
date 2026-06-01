import { motion } from 'framer-motion'
import GlassCard from '../../../components/common/GlassCard'

const ConfirmSubmitModal = ({ isLastModule, onCancel, onConfirm }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center p-4"
  >
    <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 14, scale: 0.98 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-md"
    >
      <div className="absolute -inset-8 rounded-full bg-amber-300/10 blur-3xl" />
      <GlassCard className="relative p-6 md:p-7">
        <p className="text-amber-300/60 text-xs tracking-[0.24em] mb-3">
          CONFIRM
        </p>
        <h3 className="text-xl font-semibold text-amber-100 mb-4">
          {isLastModule ? '准备生成你的转向地图了吗？' : '这一组先收在这里吗？'}
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed mb-7">
          {isLastModule
            ? '你已经为这次探索留下了足够多的线索。确认后，我们会把它们整理成你的转向地图。'
            : '你已经为这一组留下了足够多的线索。确认后，我们会把它放进你的转向地图，然后继续下一组。'}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onCancel}
            className="min-h-[44px] rounded-2xl border border-white/15 text-slate-300 hover:text-amber-50 hover:border-amber-300/40 transition-all"
          >
            我再想想
          </button>
          <button
            onClick={onConfirm}
            className="min-h-[44px] rounded-2xl bg-amber-700/80 hover:bg-amber-600 text-amber-50 font-medium transition-colors"
          >
            {isLastModule ? '确认生成' : '确认，进入下一组'}
          </button>
        </div>
      </GlassCard>
    </motion.div>
  </motion.div>
)

export default ConfirmSubmitModal
