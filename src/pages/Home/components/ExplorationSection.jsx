import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import GlassCard from '../../../components/common/GlassCard'

const explorationEntries = [
  {
    eyebrow: 'PERSONAL EXPERIENCE',
    title: '30天内在自我探索',
    description: '每天一个问题，陪你慢慢看见自己的情绪、关系模式和真实需要。',
    tags: ['个人探索', '30天', '启示卡'],
    buttonText: '进入探索',
    path: '/exploration/intro',
  },
  {
    eyebrow: 'GROUP EXPERIENCE',
    title: '30次人生转向探索局',
    description: '为工作倦怠、转型迷茫、想拓宽同频连接的人设计的探索体验。',
    tags: ['小组探索', '2.5小时', '人生转向'],
    buttonText: '输入编号进入',
    path: '/transition-lab/join',
  },
]

const ExplorationSection = () => {
  const navigate = useNavigate()

  return (
    <section id="inner-exploration-section" className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-amber-300/60 text-xs tracking-[0.24em] mb-3">
            START HERE
          </p>
          <h2 className="text-2xl md:text-4xl font-bold text-amber-50 mb-3">
            当前可以开始的探索
          </h2>
          <p className="text-slate-400 leading-relaxed">
            选择一种方式，开始看见自己。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {explorationEntries.map((entry, index) => (
            <motion.div
              key={entry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <GlassCard className="h-full p-5 md:p-6">
                <div className="flex h-full flex-col">
                  <p className="text-amber-300/60 text-xs tracking-[0.2em] mb-3">
                    {entry.eyebrow}
                  </p>
                  <h3 className="text-xl md:text-2xl text-amber-50 font-semibold mb-3">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-5">
                    {entry.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-amber-300/15 bg-amber-300/10 px-3 py-1 text-xs text-amber-100/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => navigate(entry.path)}
                    className="mt-auto min-h-[46px] w-full px-5 py-3 bg-slate-950/40 border border-amber-400/25 hover:border-amber-300/50 hover:bg-amber-900/20 text-amber-100 rounded-2xl transition-all"
                  >
                    {entry.buttonText}
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExplorationSection
