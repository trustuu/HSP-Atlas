import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import GlassCard from '../../components/common/GlassCard'
import Toast from '../../components/common/Toast'
import TransitionShell from './components/TransitionShell'
import {
  defaultTransitionAnswers,
  posterSummaryCard,
  resultDeepReport,
  transitionModules,
} from './mockTransitionLab'

const getStoredJson = (key, fallback) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

const posterRows = [
  ['我现在处在', posterSummaryCard.currentState],
  ['我真正想靠近的是', posterSummaryCard.direction],
  ['我已经拥有', posterSummaryCard.assets],
  ['我接下来7天的小实验', posterSummaryCard.experiment],
  ['送给自己的话', posterSummaryCard.sentence],
]

const legacyInsightTitleMap = Object.fromEntries([
  [`我听见了${'什么'}`, ['我听见了你的亮光', 'light']],
  [`你可能${'卡住'}的地方`, ['也许这是一条线索', 'clue']],
  [`给你的一个${'建议'}`, ['你可以轻轻试一下', 'try']],
  [`留给你继续${'想'}的问题`, ['留给你的一个小问题', 'question']],
])

const normalizeInsightCards = (cards, fallbackCards) => {
  if (!cards?.length) return fallbackCards

  return cards.map((card, index) => {
    const legacy = legacyInsightTitleMap[card.title]
    const fallback = fallbackCards[index]

    return {
      ...card,
      title: legacy?.[0] || card.title || fallback?.title,
      type: legacy?.[1] || card.type || fallback?.type || 'light',
      content: card.content || fallback?.content,
    }
  })
}

const TransitionResultPage = () => {
  const navigate = useNavigate()
  const { groupCode = 'ATLAS2026' } = useParams()
  const [toast, setToast] = useState('')
  const session = getStoredJson(`transition_lab_session_${groupCode}`, null)
  const answers = session?.answersByModule
    ? transitionModules.map((_, index) => session.answersByModule[`module-${index + 1}`] || '')
    : getStoredJson(`transition_lab_answers_${groupCode}`, defaultTransitionAnswers)
  const insightsByModule = session?.insightsByModule || getStoredJson(`transition_lab_insights_${groupCode}`, {})
  const finalInsightGroups = transitionModules.map((item, index) => {
    const versions = insightsByModule[`module-${index + 1}`] || []
    const lastInsight = versions[versions.length - 1]
    const fallbackCards = item.insightCards || [
      {
        title: item.insightTitle,
        content: item.insightContent,
        type: 'light',
      },
    ]

    return {
      moduleTitle: item.title,
      answer: answers[index],
      cards: normalizeInsightCards(lastInsight?.cards, fallbackCards),
    }
  })

  const copyText = useMemo(() => {
    const reportText = resultDeepReport.sections
      .map((section, index) => `${index + 1}. ${section.title}\n${section.content}`)
      .join('\n\n')
    const posterText = posterRows
      .map(([label, value]) => `${label}：${value}`)
      .join('\n')
    const cardsText = finalInsightGroups
      .map((group, index) => {
        const cardText = group.cards
          .map((card) => `- ${card.title}：${card.content}`)
          .join('\n')

        return `${index + 1}. ${group.moduleTitle}\n我的回答：${group.answer || '暂未填写'}\n${cardText}`
      })
      .join('\n\n')

    return [
      resultDeepReport.title,
      resultDeepReport.intro,
      '',
      reportText,
      '',
      posterSummaryCard.title,
      posterText,
      '',
      '我的阶段启示卡',
      cardsText,
    ].join('\n')
  }, [finalInsightGroups])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText)
      setToast('已复制，你可以把这份内容保存到自己的笔记里。')
    } catch {
      setToast('当前浏览器不支持自动复制，你可以手动选中文本保存。')
    }
  }

  return (
    <TransitionShell maxWidth="max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <p className="text-amber-300/70 text-xs tracking-[0.24em] mb-3">
          TRANSITION MAP
        </p>
        <h1 className="text-3xl md:text-5xl font-bold text-amber-50 mb-4">
          你的转向地图已经生成
        </h1>
        <p className="text-slate-300 max-w-2xl mx-auto leading-relaxed">
          这不是一个最终答案，而是一份帮助你看清当前阶段、重新开始小实验的地图。
        </p>
      </motion.div>

      <GlassCard className="p-6 md:p-8 mb-6">
        <div className="mb-7">
          <p className="text-amber-300/60 text-xs tracking-[0.2em] mb-3">
            DEEP REPORT
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-amber-100 mb-3">
            {resultDeepReport.title}
          </h2>
          <p className="text-slate-300 leading-relaxed max-w-3xl">
            {resultDeepReport.intro}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {resultDeepReport.sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="rounded-2xl border border-white/10 bg-slate-950/25 p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-300/30 bg-amber-300/10 text-sm text-amber-100">
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold text-amber-50">
                  {section.title}
                </h3>
              </div>
              <p className="text-slate-300 text-sm md:text-base leading-7">
                {section.content}
              </p>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <section className="mx-auto mb-6 w-full max-w-[520px]">
        <div className="relative overflow-hidden rounded-[28px] border border-amber-300/25 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.20),transparent_34%),linear-gradient(160deg,rgba(15,23,42,0.98),rgba(2,6,23,0.95))] p-6 shadow-2xl shadow-amber-950/30">
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-amber-200/70 to-transparent" />
          <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-amber-300/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="relative">
            <p className="text-amber-300/60 text-xs tracking-[0.28em] mb-4">
              POSTER CARD
            </p>
            <h2 className="text-2xl font-semibold text-amber-50 mb-6">
              {posterSummaryCard.title}
            </h2>
            <div className="space-y-4">
              {posterRows.map(([label, value], index) => (
                <div
                  key={label}
                  className={index === posterRows.length - 1
                    ? 'rounded-2xl border border-amber-300/25 bg-amber-300/10 p-4'
                    : 'border-b border-white/10 pb-4'}
                >
                  <p className="text-xs text-amber-300/65 mb-2">{label}</p>
                  <p className={index === posterRows.length - 1
                    ? 'text-lg font-medium leading-relaxed text-amber-50'
                    : 'text-sm leading-relaxed text-slate-100'}>
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GlassCard className="p-6 md:p-8 mb-6">
        <h2 className="text-xl font-semibold text-amber-100 mb-5">
          我的阶段启示卡
        </h2>
        <div className="space-y-4">
          {finalInsightGroups.map((group, index) => (
            <details
              key={group.moduleTitle}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
              open={index < 2}
            >
              <summary className="cursor-pointer text-amber-100 font-medium leading-relaxed">
                {index + 1}. {group.moduleTitle}
              </summary>
              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/25 p-4">
                <p className="text-xs text-amber-300/60 mb-2">我的回答</p>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {group.answer || '暂未填写'}
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-3 mt-3">
                {group.cards.map((card) => (
                  <div
                    key={`${group.moduleTitle}-${card.title}`}
                    className="rounded-2xl border border-white/10 bg-slate-950/25 p-4"
                  >
                    <p className="text-amber-100 text-sm font-medium mb-2">
                      {card.title}
                    </p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {card.content}
                    </p>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>
      </GlassCard>

      <div className="grid md:grid-cols-2 gap-3">
        <button
          onClick={handleCopy}
          className="min-h-[48px] px-6 py-3 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-amber-50 font-medium rounded-2xl shadow-lg transition-all duration-300"
        >
          复制我的完整内容
        </button>
        <button
          onClick={() => navigate('/')}
          className="min-h-[48px] px-6 py-3 rounded-2xl border border-white/15 text-slate-300 hover:text-amber-50 hover:border-amber-300/40 transition-all"
        >
          返回首页
        </button>
      </div>

      <p className="text-slate-600 text-xs mt-4 text-center">
        后续预留：保存长图 / 导出PDF
      </p>

      {toast && (
        <Toast
          message={toast}
          type="success"
          duration={2800}
          onClose={() => setToast('')}
        />
      )}
    </TransitionShell>
  )
}

export default TransitionResultPage
