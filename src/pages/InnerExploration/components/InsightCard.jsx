import { motion } from 'framer-motion'

const InsightCard = ({ card, currentIndex, totalCards, onNext, onClose }) => {
  return (
    <div className="relative">
      <motion.div
        key={card.id}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        onClick={onNext}
        className="relative w-full aspect-[3/4] cursor-pointer"
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 border border-amber-500/20 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900/5 via-transparent to-emerald-900/5" />

          <div className="relative h-full flex flex-col p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="text-amber-400/50 text-xs">✦</span>
                <span className="text-slate-500 text-xs">
                  {currentIndex + 1} / {totalCards}
                </span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onClose()
                }}
                className="text-slate-600 hover:text-slate-400 text-xs transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-amber-200/80 text-sm font-medium tracking-wide mb-6 text-center">
                {card.title}
              </h3>
              <p className="text-slate-200/90 text-base leading-relaxed text-center px-2">
                {card.content}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 text-center">
              <p className="text-amber-400/40 text-xs">
                {currentIndex === totalCards - 1 ? '点击收下这份启示' : '点击继续'}
              </p>
            </div>
          </div>

          <div className="absolute top-3 left-3">
            <div className="text-amber-500/10 text-xs">◇</div>
          </div>
          <div className="absolute top-3 right-3">
            <div className="text-amber-500/10 text-xs">◇</div>
          </div>
          <div className="absolute bottom-3 left-3">
            <div className="text-amber-500/10 text-xs">◇</div>
          </div>
          <div className="absolute bottom-3 right-3">
            <div className="text-amber-500/10 text-xs">◇</div>
          </div>
        </div>

        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-amber-500/5 to-emerald-500/5 blur-sm -z-10" />
      </motion.div>

      {currentIndex < totalCards - 1 && (
        <div className="absolute -right-6 top-1/2 -translate-y-1/2 opacity-15">
          <div className="w-14 h-20 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 border border-amber-500/10" />
        </div>
      )}
    </div>
  )
}

export default InsightCard