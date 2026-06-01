import { motion } from 'framer-motion'
import GlassCard from '../../components/common/GlassCard'
import TransitionShell from './components/TransitionShell'
import { mockTransitionGroup } from './mockTransitionLab'

const HostGroupSummaryPage = () => {
  const differenceTypes = [
    ['倦怠型', '仍在工作中，但意义感和能量明显下降。'],
    ['转型型', '知道旧方向不适合自己，但还不知道下一步怎么走。'],
    ['重建型', '经历空窗或变化后，正在重新寻找节奏和自信。'],
  ]

  const resonanceLines = [
    '我不是不想改变，我只是害怕走错以后更糟。',
    '我一直在等准备好，但可能我等的是一个不会失败的保证。',
    '我想认识同频的人，不是为了热闹，而是想确认自己不是孤身一人。',
  ]

  const guideQuestions = [
    '今天哪一句话最像是在替你说话？',
    '你发现自己和别人最相似的地方是什么？',
    '如果只做一个7天微实验，你愿意从哪里开始？',
    '你希望别人如何理解你现在这个阶段？',
  ]

  return (
    <TransitionShell maxWidth="max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-9"
      >
        <p className="text-amber-300/70 text-xs tracking-[0.24em] mb-3">
          HOST SUMMARY · {mockTransitionGroup.groupCode}
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-amber-50 mb-4">
          主持人小组总结
        </h1>
        <p className="text-slate-300 leading-relaxed max-w-2xl">
          这是给主持人看的 mock 页面，用于线下小组探索结束后的收束与讨论引导。
        </p>
      </motion.div>

      <div className="space-y-5">
        <GlassCard className="p-6 md:p-8">
          <h2 className="text-xl font-semibold text-amber-100 mb-4">
            这一组人的共同主题
          </h2>
          <p className="text-slate-300 leading-relaxed">
            这一组里，大多数人并不是单纯对工作不满，而是在经历一种人生转向：旧身份已经开始松动，但新的方向还没有完全长出来。
          </p>
        </GlassCard>

        <GlassCard className="p-6 md:p-8">
          <h2 className="text-xl font-semibold text-amber-100 mb-5">
            小组差异画像
          </h2>
          <div className="grid md:grid-cols-3 gap-3">
            {differenceTypes.map(([title, content]) => (
              <div key={title} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <p className="text-amber-100 font-medium mb-2">{title}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{content}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6 md:p-8">
          <h2 className="text-xl font-semibold text-amber-100 mb-5">
            匿名共鸣句
          </h2>
          <div className="space-y-3">
            {resonanceLines.map((line) => (
              <div key={line} className="rounded-2xl border border-amber-300/10 bg-amber-950/10 p-4">
                <p className="text-slate-500 text-xs mb-2">有人提到：</p>
                <p className="text-slate-100 leading-relaxed">“{line}”</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6 md:p-8">
          <h2 className="text-xl font-semibold text-amber-100 mb-5">
            主持人收束陈辞
          </h2>
          <div className="space-y-4 text-slate-300 leading-relaxed">
            <p>刚刚我们看到，每个人的故事不一样，但大家都在经历某种转向。</p>
            <p>有的人还在工作里消耗，有的人站在转型门口，有的人正在空窗期里重新确认自己。今天这场探索，不是为了让大家立刻做出一个完美决定，而是先把那个被旧生活压住的自己重新听见。</p>
            <p>接下来真正重要的，不是马上改变人生，而是在未来7天里，做一个足够小、但真实靠近自己的实验。</p>
          </div>
        </GlassCard>

        <GlassCard className="p-6 md:p-8">
          <h2 className="text-xl font-semibold text-amber-100 mb-5">
            讨论引导问题
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {guideQuestions.map((question) => (
              <div key={question} className="rounded-2xl bg-slate-950/30 border border-white/10 p-4 text-slate-200">
                {question}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </TransitionShell>
  )
}

export default HostGroupSummaryPage
