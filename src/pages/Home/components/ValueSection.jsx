import { motion } from 'framer-motion'
import GlassCard from '../../../components/common/GlassCard'
import { SparklesIcon, PencilSquareIcon, DocumentChartBarIcon } from '@heroicons/react/24/outline'

const ValueSection = () => {
  const values = [
    {
      icon: SparklesIcon,
      title: 'AI 根据你的历史回答追问',
      description: '每天的问题不是随机题库，而是基于你过去的表达，继续往更真实的地方问一点。',
    },
    {
      icon: PencilSquareIcon,
      title: '每天只写一段话',
      description: '不用写得完整，也不用写得漂亮。只需要留下当天最真实的一段表达。',
    },
    {
      icon: DocumentChartBarIcon,
      title: '30天后生成内在画像',
      description: '系统会整理你反复出现的情绪、关系模式、自我保护方式和深层渴望。',
    },
  ]

  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-bold text-center text-amber-50 mb-12"
        >
          它不是测试，而是一段持续的自我观察
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="p-6 md:p-8 h-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-2xl bg-amber-900/30 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 text-amber-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-amber-100 mb-3 leading-snug">
                      {value.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ValueSection
