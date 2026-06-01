import { motion } from 'framer-motion'

const LoadingState = ({ message = '加载中...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-amber-500/30 border-t-amber-500 rounded-full mb-4"
      />
      <p className="text-sm text-slate-400">{message}</p>
    </div>
  )
}

export default LoadingState
