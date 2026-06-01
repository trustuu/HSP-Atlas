import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'
import PrimaryButton from '../../components/common/PrimaryButton'
import SecondaryButton from '../../components/common/SecondaryButton'
import GlassCard from '../../components/common/GlassCard'
import { SparklesIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { demoJourneyProfile } from './innerExploration.mock'

const InnerExploration = () => {
  const isDemoMode = localStorage.getItem('hsp_atlas_demo_mode') === 'true'
  const currentDemoDay = parseInt(localStorage.getItem('hsp_atlas_demo_day') || '1')

  const handleExitDemo = () => {
    localStorage.removeItem('hsp_atlas_demo_mode')
    localStorage.removeItem('hsp_atlas_demo_day')
    window.location.hash = '/'
  }

  if (isDemoMode) {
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
                30天内在自我探索
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed">
                每天一个问题，只写一段真实的话。AI 会根据你的历史回答继续追问，30天后生成一份内在画像。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassCard className="p-6 mb-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-900/30 flex items-center justify-center flex-shrink-0">
                    <SparklesIcon className="w-4 h-4 text-amber-300" />
                  </div>
                  <p className="text-amber-200 text-sm">
                    你正在使用模拟数据体验。
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">当前天数</span>
                  <span className="text-sm text-amber-300">
                    第 {currentDemoDay} 天 / 30
                  </span>
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-3"
            >
              <Link to="/exploration/question" className="block">
                <PrimaryButton className="w-full min-h-[44px]">
                  <span className="flex items-center justify-center gap-2">
                    继续今天的问题
                    <ArrowRightIcon className="w-4 h-4" />
                  </span>
                </PrimaryButton>
              </Link>
              <button
                onClick={handleExitDemo}
                className="w-full min-h-[44px] px-6 text-slate-500 text-sm hover:text-slate-400 transition-colors"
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
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-amber-50 mb-4">
              30天内在自我探索
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              每天一个问题，只写一段真实的话。AI 会根据你的历史回答继续追问，30天后生成一份内在画像。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard className="p-8 mb-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center flex-shrink-0">
                  <SparklesIcon className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-amber-100 mb-2">
                    真实功能开发中
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    我们正在努力开发中。完成后，你将能够保存每天的回答，并由 AI 根据你的历史记录生成追问与报告。
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to="/exploration/intro">
              <PrimaryButton className="w-full min-h-[44px]">
                开始前说明
              </PrimaryButton>
            </Link>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  )
}

export default InnerExploration