import { motion } from 'framer-motion'
import GlassCard from '../../../components/common/GlassCard'
import { QuestionMarkCircleIcon } from '@heroicons/react/24/outline'

const PreviewQuestionCard = () => {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-bold text-center text-amber-50 mb-12"
        >
          体验一道这样的问题
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <GlassCard className="p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm text-amber-300 font-medium">第8天</span>
              <span className="w-1 h-1 rounded-full bg-slate-600"></span>
              <span className="text-sm text-emerald-400/80">看见情绪触发</span>
            </div>

            <div className="mb-6">
              <p className="text-slate-300 text-sm mb-2">今天的问题：</p>
              <h3 className="text-xl text-slate-100 leading-relaxed">
                当你没有及时回应别人时，你最害怕发生什么？
              </h3>
            </div>

            <div className="space-y-3">
              <label className="block">
                <span className="text-slate-400 text-sm">请用一段话回答。不需要完整，只需要真实。</span>
              </label>
              <textarea
                disabled
                placeholder="在这里写下你的回答..."
                className="w-full h-32 px-4 py-3 bg-slate-800/30 border border-white/5 rounded-2xl text-slate-400 placeholder-slate-600 resize-none cursor-not-allowed"
              />
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}

export default PreviewQuestionCard
