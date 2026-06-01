import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AppLayout from '../../layouts/AppLayout'
import PrimaryButton from '../../components/common/PrimaryButton'
import GlassCard from '../../components/common/GlassCard'
import AnswerTextarea from './components/AnswerTextarea'
import QuestionCard from './components/QuestionCard'
import CardFace from './components/CardFace'
import { demoThirtyDayRecords, mockCurrentProgress } from './innerExploration.mock'

const DailyQuestionPage = () => {
  const isDemoMode = localStorage.getItem('hsp_atlas_demo_mode') === 'true'
  const [currentDemoDay, setCurrentDemoDay] = useState(
    parseInt(localStorage.getItem('hsp_atlas_demo_day') || '1')
  )

  const currentDay = isDemoMode ? currentDemoDay : mockCurrentProgress.currentDay
  const totalDays = 30
  const record = isDemoMode ? demoThirtyDayRecords[currentDay - 1] : mockCurrentProgress
  const isLastDay = currentDay === 30
  const nextDay = Math.min(currentDay + 1, totalDays)

  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [showCardModal, setShowCardModal] = useState(false)
  const [showDayBridge, setShowDayBridge] = useState(false)
  const [isOpeningNextDay, setIsOpeningNextDay] = useState(false)
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [hasStartedCards, setHasStartedCards] = useState(false)
  const [hasReadAllCards, setHasReadAllCards] = useState(false)
  const [userAnswer, setUserAnswer] = useState('')
  const transitionTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current)
      }
    }
  }, [])

  const insightCards = record.insightCards?.length
    ? record.insightCards
    : [
        { id: 'aiSeen', title: '我看见了', content: record.aiSeen },
        { id: 'innerSignal', title: '内在信号', content: record.innerSignal },
        { id: 'followQuestion', title: '留给今天的问题', content: record.followQuestion },
        { id: 'summary', title: '今日启示', content: record.summary },
      ]

  const handleSubmit = (answer) => {
    setUserAnswer(answer)
    setHasSubmitted(true)
    setShowCardModal(true)
    setCurrentCardIndex(0)
    setHasStartedCards(false)
    setHasReadAllCards(false)
  }

  const handleCardStart = () => {
    setHasStartedCards(true)
  }

  const handleNextCard = () => {
    if (currentCardIndex < insightCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1)
    } else {
      setShowCardModal(false)
      setHasReadAllCards(true)
    }
  }

  const handleCloseModal = () => {
    setShowCardModal(false)
    if (hasStartedCards) {
      setHasReadAllCards(true)
    }
  }

  const handleViewInsights = () => {
    setShowCardModal(true)
    setCurrentCardIndex(0)
    setHasStartedCards(false)
  }

  const handleNextDay = () => {
    if (showDayBridge) return

    if (isDemoMode) {
      if (currentDemoDay < 30) {
        setShowDayBridge(true)
      } else {
        window.location.hash = '/exploration/report'
      }
    } else {
      window.location.hash = '/'
    }
  }

  const handleOpenNextDay = () => {
    if (isOpeningNextDay) return

    const nextDemoDay = currentDemoDay + 1

    setIsOpeningNextDay(true)
    transitionTimerRef.current = setTimeout(() => {
      localStorage.setItem('hsp_atlas_demo_day', String(nextDemoDay))
      setCurrentDemoDay(nextDemoDay)
      setHasSubmitted(false)
      setShowCardModal(false)
      setShowDayBridge(false)
      setCurrentCardIndex(0)
      setHasStartedCards(false)
      setHasReadAllCards(false)
      setUserAnswer('')
      setIsOpeningNextDay(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 1500)
  }

  const handleJumpToDay28 = () => {
    const targetDay = 28

    localStorage.setItem('hsp_atlas_demo_mode', 'true')
    localStorage.setItem('hsp_atlas_demo_day', String(targetDay))
    setCurrentDemoDay(targetDay)
    setHasSubmitted(false)
    setShowCardModal(false)
    setShowDayBridge(false)
    setIsOpeningNextDay(false)
    setCurrentCardIndex(0)
    setHasStartedCards(false)
    setHasReadAllCards(false)
    setUserAnswer('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleViewFinalReport = () => {
    if (isDemoMode) {
      localStorage.setItem('hsp_atlas_demo_day', '30')
    }
    window.location.hash = '/exploration/report'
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
            <p className="text-slate-400 text-sm">
              第 {currentDay} 天 / 共 {totalDays} 天
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6"
          >
            <QuestionCard
              day={currentDay}
              stage={record.stage}
              question={record.question}
            />
          </motion.div>

          {isLastDay ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassCard className="p-6 md:p-8">
                <div className="text-center py-3">
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    30 天的自我探索已经走到这里。现在可以查收这份由模拟数据生成的个人内在画像。
                  </p>
                  <button
                    onClick={handleViewFinalReport}
                    className="w-full min-h-[48px] px-6 py-3 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-amber-50 font-medium rounded-2xl shadow-lg transition-all duration-300"
                  >
                    查收个人内在画像
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassCard className="p-6 md:p-8">
                <h3 className="text-amber-100/80 text-sm font-medium mb-4">
                  你的回答
                </h3>
                <AnswerTextarea
                  onSubmit={handleSubmit}
                  defaultValue={isDemoMode ? record.answer : ''}
                  disabled={hasSubmitted}
                  disabledText={hasSubmitted ? '今日回答已存下' : ''}
                />
              </GlassCard>
            </motion.div>
          )}

          <AnimatePresence>
            {hasSubmitted && !showCardModal && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="mt-6 space-y-3"
              >
                {(hasReadAllCards || hasStartedCards) && (
                  <PrimaryButton onClick={handleViewInsights} className="w-full min-h-[48px]">
                    再次查看启示
                  </PrimaryButton>
                )}
                <button
                  onClick={handleNextDay}
                  onPointerUp={handleNextDay}
                  className="w-full min-h-[48px] px-6 py-3 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-amber-50 font-medium rounded-2xl shadow-lg transition-all duration-300"
                >
                  {isLastDay ? '生成内在画像' : '进入下一天'}
                </button>
                {isDemoMode && currentDay !== 28 && (
                  <button
                    onClick={handleJumpToDay28}
                    className="w-full min-h-[44px] px-6 py-3 rounded-2xl border border-amber-400/20 bg-slate-900/40 text-amber-100/80 text-sm hover:border-amber-300/40 hover:text-amber-50 transition-all"
                  >
                    进入第28天
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {showCardModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={handleCloseModal}
            />

            <div className="relative w-full max-w-md md:max-w-[480px]">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-amber-900/20 via-transparent to-emerald-900/20 blur-xl opacity-50" />

              <AnimatePresence mode="wait">
                <CardFace
                  key="daily-insight-cards"
                  card={insightCards[currentCardIndex]}
                  nextCard={insightCards[currentCardIndex + 1]}
                  currentIndex={currentCardIndex}
                  totalCards={insightCards.length}
                  onNext={handleNextCard}
                  onClose={handleCloseModal}
                  onClick={handleCardStart}
                  hasStarted={hasStartedCards}
                />
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showDayBridge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-md"
            >
              <div className="absolute -inset-10 rounded-full bg-amber-300/10 blur-3xl" />
              <GlassCard className="relative overflow-hidden p-6 md:p-7">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 via-transparent to-emerald-900/10" />
                <div className="relative">
                  <p className="text-amber-300/70 text-xs tracking-[0.24em] mb-3">
                    昨日回望
                  </p>
                  <h3 className="text-xl font-medium text-amber-50 mb-5">
                    进入第 {nextDay} 天之前
                  </h3>

                  <div className="space-y-5">
                    <div>
                      <p className="text-slate-500 text-xs mb-2">昨天留下的痕迹</p>
                      <p className="text-slate-200 text-sm leading-relaxed">
                        {record.summary}
                      </p>
                    </div>

                    <div className="rounded-xl border border-emerald-300/15 bg-emerald-950/20 p-4">
                      <p className="text-emerald-200/80 text-xs mb-2">
                        昨天你带走的问题
                      </p>
                      <p className="text-emerald-50/90 text-sm leading-relaxed">
                        {record.followQuestion}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 space-y-3">
                    <button
                      onClick={handleOpenNextDay}
                      onPointerUp={handleOpenNextDay}
                      disabled={isOpeningNextDay}
                      className="w-full min-h-[48px] px-6 py-3 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-amber-50 font-medium rounded-2xl shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isOpeningNextDay ? '正在展开新的一天' : `我看见了，展开第 ${nextDay} 天`}
                    </button>
                    <button
                      onClick={() => setShowDayBridge(false)}
                      disabled={isOpeningNextDay}
                      className="w-full min-h-[42px] text-slate-500 text-sm hover:text-slate-300 transition-colors disabled:cursor-default disabled:opacity-40"
                    >
                      先停留在今天
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            <AnimatePresence>
              {isOpeningNextDay && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: [0, 0.85, 1], scale: [0.8, 1.4, 2.8] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.45, ease: 'easeInOut' }}
                  className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center"
                >
                  <div className="h-52 w-52 rounded-full bg-gradient-to-br from-amber-200/35 via-emerald-200/20 to-transparent blur-2xl" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  )
}

export default DailyQuestionPage
