import { motion } from 'framer-motion'

const ProgressBar = ({ progress = 0, className = '' }) => {
  return (
    <div className={`w-full h-2 bg-slate-800/50 rounded-full overflow-hidden ${className}`}>
      <motion.div
        className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400"
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  )
}

export default ProgressBar
