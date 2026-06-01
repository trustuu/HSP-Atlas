import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import AppLayout from '../../layouts/AppLayout'
import PrimaryButton from '../../components/common/PrimaryButton'
import GlassCard from '../../components/common/GlassCard'
import { demoThirtyDayRecords, demoReflectionMock } from './innerExploration.mock'

const DailyReflectionPage = () => {
  const isDemoMode = localStorage.getItem('hsp_atlas_demo_mode') === 'true'
  const currentDemoDay = parseInt(localStorage.getItem('hsp_atlas_demo_day') || '1')

  const currentDay = isDemoMode ? currentDemoDay : 8
  const record = isDemoMode ? demoThirtyDayRecords[currentDay - 1] : demoReflectionMock
  const isLastDay = currentDay === 30

  const cards = record.insightCards?.length
    ? record.insightCards
    : [
        {
          id: 'aiSeen',
          title: '我看见了',
          content: record.aiSeen,
        },
        {
          id: 'innerSignal',
          title: '内在信号',
          content: record.innerSignal,
        },
        {
          id: 'followQuestion',
          title: '给你一个小问题',
          content: record.followQuestion,
        },
        {
          id: 'summary',
          title: '今日记录',
          content: record.summary,
        },
      ]

  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [showCompletion, setShowCompletion] = useState(false)

  const handleNext = () => {
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1)
    } else {
      setShowCompletion(true)
    }
  }

  const handleProceed = () => {
    if (isDemoMode) {
      if (currentDemoDay < 30) {
        localStorage.setItem('hsp_atlas_demo_day', String(currentDemoDay + 1))
        window.location.hash = '/exploration/question'
      } else {
        window.location.hash = '/exploration/report'
      }
    } else {
      window.location.hash = '/'
    }
  }

  const handleExitDemo = () => {
    localStorage.removeItem('hsp_atlas_demo_mode')
    localStorage.removeItem('hsp_atlas_demo_day')
    window.location.hash = '/'
  }

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-xl md:text-2xl font-medium text-amber-50 mb-2">
              今日反馈
            </h1>
            <p className="text-slate-400 text-sm">
              第 {currentDay} 天 / 共 30 天
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {!showCompletion ? (
              <motion.div
                key={currentCardIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <GlassCard className="p-6 md:p-8 mb-6">
                  <div className="min-h-[200px] flex flex-col justify-center">
                    <h3 className="text-base font-medium text-amber-200/80 mb-4">
                      {cards[currentCardIndex].title}
                    </h3>
                    <p className="text-slate-200 text-base leading-relaxed">
                      {cards[currentCardIndex].content}
                    </p>
                  </div>
                </GlassCard>

                <div className="text-center text-slate-500 text-xs mb-4">
                  {currentCardIndex + 1} / {cards.length}
                </div>

                <PrimaryButton onClick={handleNext} className="w-full min-h-[48px]">
                  已阅
                </PrimaryButton>
              </motion.div>
            ) : (
              <motion.div
                key="completion"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <GlassCard className="p-6 md:p-8 mb-6">
                  <div className="min-h-[160px] flex flex-col justify-center text-center">
                    <h3 className="text-xl font-medium text-amber-100 mb-4">
                      今天已经完成
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      今天不用继续回答。你只需要带着这个问题过一天。
                    </p>
                  </div>
                </GlassCard>

                <div className="space-y-3">
                  <PrimaryButton onClick={handleProceed} className="w-full min-h-[48px]">
                    {isLastDay ? '生成内在画像' : `进入第 ${currentDay + 1} 天`}
                  </PrimaryButton>
                  {isDemoMode && (
                    <button
                      onClick={handleExitDemo}
                      className="w-full min-h-[44px] text-slate-500 text-sm hover:text-slate-400 transition-colors"
                    >
                      退出模拟数据
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  )
}

export default DailyReflectionPage
