import { motion, AnimatePresence } from 'framer-motion'
import { XMarkIcon, SparklesIcon } from '@heroicons/react/24/outline'
import GlassCard from '../../../components/common/GlassCard'

const ExperienceModeModal = ({ isOpen, onClose, onShowToast }) => {
  const handleDemoMode = () => {
    localStorage.setItem('hsp_atlas_demo_mode', 'true')
    localStorage.setItem('hsp_atlas_demo_day', '1')
    onClose()
    window.location.hash = '/exploration/intro'
  }

  const handleRealMode = () => {
    onClose()
    onShowToast('真实功能正在开发中。你可以先使用模拟数据体验完整流程。')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-5"
          >
            <div className="relative w-full max-w-md z-50">
              <GlassCard className="p-6 md:p-8 relative">
                <button
                  onClick={onClose}
                  className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-slate-800/80 border border-white/10 flex items-center justify-center hover:bg-slate-700/80 transition-colors z-[100]"
                >
                  <XMarkIcon className="w-5 h-5 text-slate-400" />
                </button>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-900/30 flex items-center justify-center">
                    <SparklesIcon className="w-5 h-5 text-amber-300" />
                  </div>
                  <h3 className="text-xl font-bold text-amber-50">
                    选择体验方式
                  </h3>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-8">
                  你可以先使用一组模拟数据，体验完整的30天内在探索流程。真实功能仍在开发中，之后会支持保存你的每日回答，并由 AI 根据历史记录生成追问与报告。
                </p>

                <div className="space-y-3">
                  <button
                    onClick={handleDemoMode}
                    className="w-full h-11 px-6 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-amber-50 font-medium rounded-xl transition-all flex items-center justify-center"
                  >
                    使用模拟数据体验
                  </button>
                  <button
                    onClick={handleRealMode}
                    className="w-full h-11 px-6 bg-transparent border border-white/20 hover:border-white/40 text-slate-300 font-medium rounded-xl transition-all"
                  >
                    真实功能，开发中
                  </button>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ExperienceModeModal
