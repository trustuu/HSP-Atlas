import { motion } from 'framer-motion'

const SecondaryButton = ({ children, onClick, disabled = false, className = '', ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 bg-transparent border border-white/20 hover:border-white/40 text-slate-200 font-medium rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default SecondaryButton
