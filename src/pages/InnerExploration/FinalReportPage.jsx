import { motion } from 'framer-motion'
import AppLayout from '../../layouts/AppLayout'
import PrimaryButton from '../../components/common/PrimaryButton'
import GlassCard from '../../components/common/GlassCard'
import ReportSection from './components/ReportSection'
import { SparklesIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { demoFinalReport } from './innerExploration.mock'

const FinalReportPage = () => {
  const isDemoMode = localStorage.getItem('hsp_atlas_demo_mode') === 'true'
  const currentDemoDay = parseInt(localStorage.getItem('hsp_atlas_demo_day') || '1')
  const isReportReady = currentDemoDay >= 30

  const handleExitDemo = () => {
    localStorage.removeItem('hsp_atlas_demo_mode')
    localStorage.removeItem('hsp_atlas_demo_day')
    window.location.hash = '/'
  }

  const handleContinue = () => {
    window.location.hash = '/exploration/question'
  }

  const handleGoHome = () => {
    window.location.hash = '/'
  }

  if (isDemoMode && !isReportReady) {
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
                内在画像报告
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassCard className="p-6 md:p-8 mb-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-amber-900/30 flex items-center justify-center">
                    <SparklesIcon className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-amber-100">
                      还没有完成30天
                    </h2>
                    <p className="text-slate-400 text-sm">
                      继续完成每一天的探索，内在画像将在第30天后生成
                    </p>
                  </div>
                </div>

                <p className="text-slate-300 text-sm">
                  你正在体验第 {currentDemoDay} 天，还需要 {30 - currentDemoDay} 天才能看到报告。
                </p>
              </GlassCard>

              <PrimaryButton onClick={handleContinue} className="w-full min-h-[44px]">
                继续体验
              </PrimaryButton>

              <button
                onClick={handleExitDemo}
                className="w-full min-h-[44px] text-slate-500 text-sm hover:text-slate-400 transition-colors mt-4"
              >
                退出模拟数据
              </button>
            </motion.div>
          </div>
        </div>
      </AppLayout>
    )
  }

  if (isDemoMode && isReportReady) {
    return (
      <AppLayout>
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-amber-50 mb-4">
                内在画像报告
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-8"
            >
              <GlassCard className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-900/30 flex items-center justify-center flex-shrink-0">
                    <ExclamationTriangleIcon className="w-4 h-4 text-amber-400" />
                  </div>
                  <p className="text-amber-200/80 text-sm leading-relaxed">
                    当前为模拟数据报告，仅用于体验完整流程。真实功能开发中，未来会根据你的30天回答生成专属报告。
                  </p>
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <GlassCard className="p-6 md:p-8">
                <h2 className="text-2xl font-bold text-amber-100 mb-4">
                  {demoFinalReport.title}
                </h2>
                <p className="text-slate-300 leading-relaxed mb-8">
                  {demoFinalReport.intro}
                </p>

                <div className="space-y-2">
                  {demoFinalReport.sections.map((section, index) => (
                    <ReportSection
                      key={index}
                      title={section.title}
                      content={section.content}
                      items={section.items}
                    />
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-3"
            >
              <PrimaryButton onClick={handleGoHome} className="w-full min-h-[44px]">
                返回首页
              </PrimaryButton>
              <button
                onClick={handleExitDemo}
                className="w-full min-h-[44px] text-slate-500 text-sm hover:text-slate-400 transition-colors"
              >
                退出模拟数据
              </button>
            </motion.div>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-amber-50 mb-4">
              内在画像报告
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-slate-800/50 flex items-center justify-center">
                  <SparklesIcon className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-amber-100">
                    真实功能开发中
                  </h2>
                  <p className="text-slate-400 text-sm">
                    你的内在画像将在完成30天记录后生成。
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
                <p>完成30天的自我探索后，你将获得一份专属的内在画像报告。</p>
                <p>报告将包含：</p>
                <ul className="space-y-2 ml-4">
                  <li>· 你反复出现的情绪模式</li>
                  <li>· 你的关系互动模式</li>
                  <li>· 你的自我保护方式</li>
                  <li>· 你的深层内在需要</li>
                  <li>· 接下来的成长方向建议</li>
                </ul>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  )
}

export default FinalReportPage