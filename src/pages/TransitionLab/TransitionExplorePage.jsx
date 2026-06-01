import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import GlassCard from '../../components/common/GlassCard'
import Toast from '../../components/common/Toast'
import TransitionShell from './components/TransitionShell'
import InsightModal from './components/InsightModal'
import ConfirmSubmitModal from './components/ConfirmSubmitModal'
import {
  generateMockInsight,
  transitionModules,
} from './mockTransitionLab'

const maxInsightCount = 3

const moduleIdFor = (index) => `module-${index + 1}`

const createEmptySession = (groupCode) => ({
  groupCode,
  currentModuleIndex: 0,
  answersByModule: {},
  insightsByModule: {},
  insightCountByModule: {},
  completedModules: [],
  profile: null,
})

const normalizeSession = (session, groupCode) => {
  if (!session) return createEmptySession(groupCode)

  const completedModules = Array.isArray(session.completedModules) ? session.completedModules : []
  const rawIndex = Number(session.currentModuleIndex ?? 0)
  const safeIndex = Number.isFinite(rawIndex) ? rawIndex : 0
  const shouldResetIndex = safeIndex < 0
    || (safeIndex >= transitionModules.length && completedModules.length < transitionModules.length)

  return {
    ...session,
    groupCode,
    currentModuleIndex: shouldResetIndex ? 0 : safeIndex,
    answersByModule: session.answersByModule || {},
    insightsByModule: session.insightsByModule || {},
    insightCountByModule: session.insightCountByModule || {},
    completedModules,
    profile: session.profile || null,
  }
}

const readSession = (groupCode) => {
  try {
    const stored = localStorage.getItem(`transition_lab_session_${groupCode}`)
    if (stored) return normalizeSession(JSON.parse(stored), groupCode)
  } catch {
    // Fall through to default session.
  }

  return createEmptySession(groupCode)
}

const TransitionExplorePage = () => {
  const navigate = useNavigate()
  const { groupCode = 'ATLAS2026' } = useParams()
  const [session, setSession] = useState(() => readSession(groupCode))
  const [activeInsight, setActiveInsight] = useState(null)
  const [showConfirm, setShowConfirm] = useState(false)
  const [toast, setToast] = useState('')

  const currentIndex = session.currentModuleIndex || 0
  const allModulesCompleted = (session.completedModules || []).length >= transitionModules.length
  const currentModule = transitionModules[currentIndex]
  const currentModuleId = moduleIdFor(currentIndex)
  const currentAnswer = session.answersByModule?.[currentModuleId] || ''
  const currentInsights = session.insightsByModule?.[currentModuleId] || []
  const insightCount = currentInsights.length
  const hasGeneratedInsight = insightCount > 0
  const remainingInsights = Math.max(maxInsightCount - insightCount, 0)
  const isLastModule = currentIndex === transitionModules.length - 1
  const hasReachedLimit = insightCount >= maxInsightCount

  const progressText = useMemo(
    () => `第 ${currentIndex + 1} 组 / 共 ${transitionModules.length} 组`,
    [currentIndex]
  )

  useEffect(() => {
    if (!session.profile) {
      navigate(`/transition-lab/session/${groupCode}/profile`, { replace: true })
      return
    }

    if (currentIndex >= transitionModules.length && allModulesCompleted) {
      navigate(`/transition-lab/session/${groupCode}/result`, { replace: true })
      return
    }

    if (currentIndex >= transitionModules.length && !allModulesCompleted) {
      updateSession((current) => ({
        ...current,
        currentModuleIndex: 0,
      }))
    }
  }, [allModulesCompleted, currentIndex, groupCode, navigate, session.profile])

  useEffect(() => {
    localStorage.setItem(`transition_lab_session_${groupCode}`, JSON.stringify(session))
    localStorage.setItem(`transition_lab_answers_${groupCode}`, JSON.stringify(
      transitionModules.map((_, index) => session.answersByModule?.[moduleIdFor(index)] || '')
    ))
    localStorage.setItem(`transition_lab_insights_${groupCode}`, JSON.stringify(session.insightsByModule || {}))
  }, [groupCode, session])

  const updateSession = (updater) => {
    setSession((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater
      return {
        ...next,
        groupCode,
      }
    })
  }

  const updateAnswer = (value) => {
    updateSession((current) => ({
      ...current,
      answersByModule: {
        ...current.answersByModule,
        [currentModuleId]: value,
      },
    }))
  }

  const handleGenerateInsight = () => {
    if (!currentAnswer.trim()) {
      setToast('先写下一点内容，再让系统为你生成启示。')
      return
    }

    if (hasReachedLimit) {
      setToast('本题启示次数已达上限，你可以提交本组进入下一组。')
      return
    }

    const nextVersion = insightCount + 1
    const insight = generateMockInsight(currentModule, currentAnswer, nextVersion)

    updateSession((current) => ({
      ...current,
      insightsByModule: {
        ...current.insightsByModule,
        [currentModuleId]: [
          ...(current.insightsByModule?.[currentModuleId] || []),
          insight,
        ],
      },
    }))
    setActiveInsight(insight)
  }

  const handleAskSubmit = () => {
    setShowConfirm(true)
  }

  const handleConfirmSubmit = () => {
    const completedModules = Array.from(new Set([
      ...(session.completedModules || []),
      currentModuleId,
    ]))

    if (isLastModule) {
      updateSession((current) => ({
        ...current,
        completedModules,
      }))
      navigate(`/transition-lab/session/${groupCode}/result`)
      return
    }

    updateSession((current) => ({
      ...current,
      currentModuleIndex: currentIndex + 1,
      completedModules,
    }))
    setShowConfirm(false)
    setActiveInsight(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!session.profile || !currentModule) {
    return null
  }

  return (
    <TransitionShell maxWidth="max-w-3xl">
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <div className="mb-7">
          <p className="text-amber-300/70 text-sm mb-3">{progressText}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-amber-50 mb-3">
            {currentModule.title}
          </h1>
          <p className="text-slate-300 leading-relaxed">
            {currentModule.description}
          </p>
        </div>

        <GlassCard className="p-6 md:p-8">
          <div className="mb-7">
            <p className="text-slate-500 text-sm mb-3">当前问题</p>
            <h2 className="text-xl md:text-2xl text-slate-100 leading-relaxed">
              {currentModule.question}
            </h2>
          </div>

          <textarea
            value={currentAnswer}
            onChange={(event) => updateAnswer(event.target.value)}
            rows={8}
            className="w-full rounded-2xl bg-slate-950/40 border border-white/10 p-4 text-slate-100 placeholder:text-slate-600 resize-none focus:outline-none focus:border-amber-500/50"
            placeholder="不用写得完整，先写下你最真实的第一反应。"
          />

          <div className="mt-4 min-h-[24px]">
            {hasReachedLimit ? (
              <p className="text-sm text-amber-200/70">
                本组启示次数已达上限，你可以提交进入下一组。
              </p>
            ) : insightCount > 0 ? (
              <p className="text-sm text-slate-400">
                你已经查看过 {insightCount} 次启示，还可以查看 {remainingInsights} 次。
              </p>
            ) : null}
          </div>

          <div className="mt-5 space-y-3">
            <button
              onClick={handleGenerateInsight}
              disabled={hasReachedLimit}
              className="w-full min-h-[48px] px-6 py-3 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-amber-50 font-medium rounded-2xl shadow-lg transition-all duration-300 disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {hasGeneratedInsight ? '我修改了答案，给我一些启示' : '我写完了，给我一些启示'}
            </button>

            {hasGeneratedInsight && (
              <button
                onClick={handleAskSubmit}
                className="w-full min-h-[46px] px-6 py-3 rounded-2xl border border-amber-400/25 bg-slate-950/30 text-amber-100 hover:border-amber-300/50 transition-all"
              >
                {isLastModule ? '完成探索，生成我的转向地图' : '这一组先到这里，进入下一组'}
              </button>
            )}
          </div>
        </GlassCard>
      </motion.div>

      <AnimatePresence>
        {activeInsight && (
          <InsightModal
            insight={activeInsight}
            onClose={() => setActiveInsight(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showConfirm && (
          <ConfirmSubmitModal
            isLastModule={isLastModule}
            onCancel={() => setShowConfirm(false)}
            onConfirm={handleConfirmSubmit}
          />
        )}
      </AnimatePresence>

      {toast && (
        <Toast
          message={toast}
          type="warning"
          duration={2800}
          onClose={() => setToast('')}
        />
      )}
    </TransitionShell>
  )
}

export default TransitionExplorePage
