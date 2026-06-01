import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PrimaryButton from '../../../components/common/PrimaryButton'

const MIN_CHARS = 30
const MAX_CHARS = 500

const AnswerTextarea = ({ 
  onSubmit, 
  placeholder = '请用一段话回答。不需要完整，只需要真实。', 
  defaultValue = '',
  disabled = false,
  disabledText = ''
}) => {
  const [value, setValue] = useState(defaultValue)
  const [charCount, setCharCount] = useState(0)

  useEffect(() => {
    setCharCount(value.length)
  }, [value])

  const isTooShort = charCount > 0 && charCount < MIN_CHARS
  const isValid = charCount >= MIN_CHARS && charCount <= MAX_CHARS

  const handleSubmit = () => {
    if (isValid) {
      onSubmit(value)
    }
  }

  if (disabled) {
    return (
      <div className="space-y-4">
        <div className="relative">
          <textarea
            value={value}
            readOnly
            disabled
            className="w-full h-40 px-4 py-3 bg-slate-800/30 border border-white/5 rounded-2xl text-slate-300 placeholder-slate-600 resize-none opacity-60 cursor-not-allowed"
          />
          {disabledText && (
            <div className="absolute bottom-3 left-3 right-3">
              <p className="text-slate-500 text-sm italic">
                {disabledText}
              </p>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value.slice(0, MAX_CHARS))}
          placeholder={placeholder}
          className="w-full h-40 px-4 py-3 bg-slate-800/50 border border-white/10 rounded-2xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 resize-none transition-colors"
        />
        <div className="absolute bottom-3 right-3 text-xs text-slate-500">
          {charCount} / {MAX_CHARS}
        </div>
      </div>

      {isTooShort && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="p-3 bg-amber-900/20 border border-amber-700/30 rounded-xl"
        >
          <p className="text-amber-200/80 text-sm">
            这句话已经有方向了，可以再多写一点：当时发生了什么？你心里最明显的反应是什么？
          </p>
        </motion.div>
      )}

      <div className="flex justify-end">
        <PrimaryButton
          onClick={handleSubmit}
          disabled={!isValid}
          className="min-h-[44px]"
        >
          存下今天这一段
        </PrimaryButton>
      </div>
    </motion.div>
  )
}

export default AnswerTextarea