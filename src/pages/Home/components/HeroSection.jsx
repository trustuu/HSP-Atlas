import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import GlassCard from '../../../components/common/GlassCard'

const HeroSection = () => {
  const [showContactModal, setShowContactModal] = useState(false)

  return (
    <section className="container mx-auto px-4 pt-12 pb-12 md:pt-16 md:pb-20">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-amber-300/70 text-xs tracking-[0.24em] mb-4">
              HSP ATLAS
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-amber-50 mb-4 leading-tight">
              探索人生无限地图<br />
              重塑闪闪发光的自我
            </h1>
            <p className="text-base text-slate-300 mb-3 leading-relaxed">
              不灌鸡汤，坚持科学，<br />
              我们可以慢慢来，但要在真实世界里，走向更理想的自己。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlassCard className="p-5 md:p-6">
              <div className="mb-5">
                <span className="text-base text-amber-300/70 tracking-[0.15em] font-medium">
                  作者简介
                </span>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-5">
                <div className="flex items-center gap-4">
                  <img
                    src="image/yoyo.png"
                    alt="yoyo"
                    className="h-[72px] w-[72px] rounded-full border border-amber-300/25 object-cover shadow-lg shadow-amber-950/20"
                  />
                  <div>
                    <p className="text-2xl font-semibold text-amber-50">yoyo</p>
                    <p className="text-xs text-slate-500 mt-1">HSP Atlas creator</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowContactModal(true)}
                  className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/30 px-3 py-2 text-sm text-slate-300 transition-all hover:border-amber-300/40 hover:text-amber-100"
                >
                  <img
                    src="image/qr-icon.svg"
                    alt=""
                    className="h-5 w-5 opacity-80"
                  />
                  联系我
                </button>
              </div>

              <div className="space-y-3 mb-6 text-sm leading-relaxed">
                <p className="text-slate-100">
                  INFJ｜ex 🔪 产品经理｜提供 AI 定制服务
                </p>
                <p className="text-slate-300">
                  常在福州，定期在 52Hz 等数字游民社区
                </p>
                <p className="text-slate-400">
                  喜欢轻徒步、deep talk，拆解疑难杂症、探索 AI + 人生无限游戏、创作幽默漫画
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showContactModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
            onClick={() => setShowContactModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.28 }}
              className="w-full max-w-sm rounded-3xl border border-white/10 bg-slate-950/90 p-6 shadow-2xl shadow-black/30"
              onClick={(event) => event.stopPropagation()}
            >
              <p className="text-xl font-semibold text-amber-100 mb-3">
                联系 yoyo
              </p>
              <p className="text-sm leading-relaxed text-slate-300 mb-5">
                扫码添加微信，聊聊 AI、自我探索或你的产品想法。
              </p>
              <div className="flex justify-center mb-5">
                <img
                  src="image/qr.png"
                  alt="联系 yoyo 二维码"
                  className="h-[200px] w-[200px] rounded-2xl border border-white/10 bg-white object-cover p-2"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowContactModal(false)}
                className="min-h-[44px] w-full rounded-2xl border border-amber-300/25 bg-amber-700/70 px-5 py-3 text-amber-50 transition-colors hover:bg-amber-600"
              >
                关闭
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default HeroSection
