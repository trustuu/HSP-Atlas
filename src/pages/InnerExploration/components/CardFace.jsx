import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const flipTransition = {
  duration: 0.34,
  ease: [0.22, 1, 0.36, 1],
}

const CardShell = ({ children, isCover = false, type = 'letter' }) => (
  <div
    className={`absolute inset-0 rounded-2xl border shadow-2xl overflow-hidden ${
      isCover
        ? 'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 border-amber-500/30'
        : type === 'question'
          ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 border-emerald-400/25'
        : 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 border-amber-500/20'
    }`}
    style={{ backfaceVisibility: 'hidden' }}
  >
    <div
      className={`absolute inset-0 ${
        isCover
          ? 'bg-gradient-to-br from-amber-900/10 via-transparent to-emerald-900/10'
          : type === 'question'
            ? 'bg-gradient-to-br from-emerald-800/10 via-transparent to-amber-700/5'
          : 'bg-gradient-to-br from-amber-900/5 via-transparent to-emerald-900/5'
      }`}
    />
    {children}
    <div className="absolute top-3 left-3 text-amber-500/10 text-xs">◇</div>
    <div className="absolute top-3 right-3 text-amber-500/10 text-xs">◇</div>
    <div className="absolute bottom-3 left-3 text-amber-500/10 text-xs">◇</div>
    <div className="absolute bottom-3 right-3 text-amber-500/10 text-xs">◇</div>
  </div>
)

const CardCover = ({ currentIndex, totalCards }) => (
  <CardShell isCover>
    <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
      <div className="mb-8 text-center">
        <div className="text-amber-400/40 text-4xl mb-3">✦</div>
        <div className="flex gap-3 justify-center">
          <div className="w-1 h-1 rounded-full bg-amber-400/30" />
          <div className="w-1 h-1 rounded-full bg-amber-400/30" />
          <div className="w-1 h-1 rounded-full bg-amber-400/30" />
        </div>
      </div>

      <div className="text-center">
        <p className="text-amber-200/60 text-sm tracking-[0.2em] mb-2">今日启示</p>
        <p className="text-amber-400/40 text-xs tracking-widest">TAP TO REVEAL</p>
      </div>

      <div className="absolute bottom-6 left-0 right-0 text-center">
        <div className="flex justify-center gap-1">
          {Array.from({ length: totalCards }).map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${
                i <= currentIndex ? 'bg-amber-500/60' : 'bg-slate-700'
              }`}
            />
          ))}
        </div>
        <p className="text-slate-600 text-xs mt-2">
          {currentIndex + 1} / {totalCards}
        </p>
      </div>
    </div>
  </CardShell>
)

const CardContent = ({ card, currentIndex, totalCards, onClose }) => {
  const isLastCard = currentIndex === totalCards - 1
  const isQuestion = card.type === 'question'

  return (
    <CardShell type={card.type}>
      <div className="relative h-full flex flex-col p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className={`${isQuestion ? 'text-emerald-300/70' : 'text-amber-400/50'} text-xs`}>
              {isQuestion ? '◌' : '✦'}
            </span>
            <span className="text-slate-500 text-xs">
              {currentIndex + 1} / {totalCards}
            </span>
          </div>
          <button
            onClick={(event) => {
              event.stopPropagation()
              onClose()
            }}
            className="relative z-10 w-8 h-8 rounded-full text-slate-500 hover:text-slate-300 hover:bg-white/5 text-xs transition-colors"
            aria-label="关闭今日启示"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-center min-h-0">
          <h3 className={`${isQuestion ? 'text-emerald-200/90' : 'text-amber-200/80'} text-sm font-medium tracking-wide mb-5 text-center`}>
            {card.title}
          </h3>
          <p className={`${isQuestion ? 'text-emerald-50/90 text-[16px] md:text-[17px]' : 'text-slate-200/90 text-[15px] md:text-base'} leading-relaxed text-center px-1 overflow-y-auto`}>
            {card.content}
          </p>
        </div>

        <div className={`mt-6 pt-4 border-t ${isQuestion ? 'border-emerald-300/10' : 'border-white/5'} text-center`}>
          <p className={`${isQuestion ? 'text-emerald-300/50' : 'text-amber-400/40'} text-xs`}>
            {isLastCard ? '点击收下这份启示' : '点击继续'}
          </p>
        </div>
      </div>
    </CardShell>
  )
}

const CardFace = ({ card, nextCard, currentIndex, totalCards, onNext, onClose, onClick, hasStarted }) => {
  const [displayCard, setDisplayCard] = useState(card)
  const [displayIndex, setDisplayIndex] = useState(currentIndex)
  const [rotation, setRotation] = useState(0)
  const [phase, setPhase] = useState(hasStarted ? 'content' : 'cover')
  const [isAnimating, setIsAnimating] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (isAnimating) return
    setDisplayCard(card)
    setDisplayIndex(currentIndex)
    setRotation(0)
    setPhase(hasStarted ? 'content' : 'cover')
  }, [card, currentIndex, hasStarted, isAnimating])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const clearTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }

  const handleClick = () => {
    if (isAnimating) return

    if (!hasStarted) {
      setIsAnimating(true)
      setRotation(90)
      timeoutRef.current = setTimeout(() => {
        onClick?.()
        setPhase('content')
        setDisplayCard(card)
        setDisplayIndex(currentIndex)
        setRotation(-90)

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setRotation(0)
            timeoutRef.current = setTimeout(() => {
              setIsAnimating(false)
              clearTimer()
            }, 360)
          })
        })
      }, 340)
      return
    }

    if (currentIndex >= totalCards - 1) {
      onNext()
      return
    }

    setIsAnimating(true)
    setRotation(90)

    timeoutRef.current = setTimeout(() => {
      setDisplayCard(nextCard)
      setDisplayIndex(currentIndex + 1)
      onNext()
      setRotation(-90)

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setRotation(0)
          timeoutRef.current = setTimeout(() => {
            setIsAnimating(false)
            clearTimer()
          }, 360)
        })
      })
    }, 340)
  }

  return (
    <div className="relative w-full aspect-[3/4]" style={{ perspective: 1200 }}>
      <motion.div
        animate={{ rotateY: rotation }}
        transition={flipTransition}
        onClick={handleClick}
        className="absolute inset-0 cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {phase === 'content' ? (
          <CardContent
            card={displayCard}
            currentIndex={displayIndex}
            totalCards={totalCards}
            onClose={onClose}
          />
        ) : (
          <CardCover currentIndex={displayIndex} totalCards={totalCards} />
        )}
      </motion.div>

      {displayIndex < totalCards - 1 && (
        <div className="absolute -right-6 top-1/2 -translate-y-1/2 opacity-15 -z-10">
          <div className="w-14 h-20 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 border border-amber-500/10" />
        </div>
      )}
    </div>
  )
}

export default CardFace
