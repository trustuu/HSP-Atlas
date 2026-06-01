import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Toast = ({ message, type = 'info', duration = 3000, onClose }) => {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(onClose, 300)
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  const bgColor = {
    info: 'bg-blue-900/80 border-blue-700/50',
    success: 'bg-emerald-900/80 border-emerald-700/50',
    warning: 'bg-amber-900/80 border-amber-700/50',
    error: 'bg-red-900/80 border-red-700/50',
  }[type]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl border backdrop-blur-xl ${bgColor}`}
        >
          <p className="text-sm text-slate-100">{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Toast
