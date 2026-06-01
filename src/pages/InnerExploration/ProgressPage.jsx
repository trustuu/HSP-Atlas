import { motion } from 'framer-motion'
import AppLayout from '../../layouts/AppLayout'
import PrimaryButton from '../../components/common/PrimaryButton'
import GlassCard from '../../components/common/GlassCard'
import { SparklesIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

const ProgressPage = () => {
  const isDemoMode = localStorage.getItem('hsp_atlas_demo_mode') === 'true'
  const currentDemoDay = parseInt(localStorage.getItem('hsp_atlas_demo_day') || '1')

  const handleExitDemo = () => {
    localStorage.removeItem('hsp_atlas_demo_mode')
    localStorage.removeItem('hsp_atlas_demo_day')
    window.location.hash = '/'
  }

  const handleContinue = () => {
    window.location.hash = '/exploration/question'
  }

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-amber-50 mb-4">
              探索进度
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard className="p-6 mb-8">
              {isDemoMode ? (
                <>
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-amber-900/30 flex items-center justify-center flex-shrink-0">
                      <SparklesIcon className="w-4 h-4 text-amber-300" />
                    </div>
                    <p className="text-amber-200/80 text-sm">
                      模拟体验进行中
                    </p>
                  </div>
                  <p className="text-slate-300 mb-6">
                    你正在体验第 {currentDemoDay} 天。这个页面暂时不展示统计，继续回到今天的问题即可。
                  </p>
                </>
              ) : (
                <p className="text-slate-300 mb-6">
                  这个页面暂时不展示统计，继续回到今天的问题即可。
                </p>
              )}
              <PrimaryButton onClick={handleContinue} className="w-full min-h-[44px]">
                <span className="flex items-center justify-center gap-2">
                  继续今天的问题
                  <ArrowRightIcon className="w-4 h-4" />
                </span>
              </PrimaryButton>
            </GlassCard>

            {isDemoMode && (
              <button
                onClick={handleExitDemo}
                className="w-full min-h-[44px] text-slate-500 text-sm hover:text-slate-400 transition-colors"
              >
                退出模拟数据
              </button>
            )}
          </motion.div>
        </div>
      </div>
    </AppLayout>
  )
}

export default ProgressPage