import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'
import PrimaryButton from '../../components/common/PrimaryButton'

const IntroPage = () => {
  const navigate = useNavigate()

  const keywords = [
    { text: '直面内心', x: -40, y: -60, delay: 0.2, scale: 1, opacity: 0.7 },
    { text: '不曾被察觉的', x: 50, y: -50, delay: 0.4, scale: 0.9, opacity: 0.6 },
    { text: '被压下的感受', x: -60, y: 0, delay: 0.6, scale: 0.85, opacity: 0.55 },
    { text: '真实需要', x: 70, y: 20, delay: 0.8, scale: 0.95, opacity: 0.65 },
    { text: '边界', x: -30, y: 60, delay: 1, scale: 0.8, opacity: 0.5 },
    { text: '关系模式', x: 45, y: 70, delay: 1.2, scale: 0.9, opacity: 0.6 },
    { text: '慢慢看见自己', x: -55, y: -20, delay: 1.4, scale: 1, opacity: 0.75 },
    { text: '被忽略的声音', x: 55, y: -10, delay: 1.6, scale: 0.85, opacity: 0.55 },
  ]

  const handleStart = () => {
    window.location.hash = '/exploration/question'
  }

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-12 md:py-16 min-h-[85vh] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h1 className="text-2xl md:text-3xl font-medium text-amber-50 mb-3">
              开始之前，先慢下来
            </h1>
            <p className="text-slate-400 text-sm">
              给自己一点安静，准备开始这段向内的书写。
            </p>
          </motion.div>

          <div className="relative w-full aspect-square max-w-[300px] md:max-w-[380px] mb-10">
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.6, 0.8, 0.6],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-900/30 via-amber-800/20 to-transparent blur-xl"
            />
            <motion.div
              animate={{
                scale: [1, 1.03, 1],
                opacity: [0.5, 0.7, 0.5],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute inset-6 rounded-full bg-gradient-to-tr from-amber-900/20 via-transparent to-amber-800/20 blur-lg"
            />
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute inset-10 rounded-full bg-amber-900/10 blur-md"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-amber-900/40 to-amber-800/30 blur-sm"
              />
            </div>
            {keywords.map((keyword, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [keyword.opacity, keyword.opacity + 0.15, keyword.opacity],
                  x: [keyword.x, keyword.x + 8, keyword.x],
                  y: [keyword.y, keyword.y + 5, keyword.y],
                }}
                transition={{
                  duration: 4 + index * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: keyword.delay,
                }}
                style={{
                  left: "50%",
                  top: "50%",
                  transform: `translate(-50%, -50%) translate(${keyword.x}px, ${keyword.y}px)`,
                }}
                className="absolute whitespace-nowrap text-xs md:text-sm text-white/50"
              >
                {keyword.text}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="w-full max-w-xs"
          >
            <PrimaryButton onClick={handleStart} className="w-full min-h-[48px]">
              我准备好了，开启30天的探索旅行
            </PrimaryButton>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  )
}

export default IntroPage