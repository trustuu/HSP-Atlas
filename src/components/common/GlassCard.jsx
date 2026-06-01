import { motion } from 'framer-motion'

const GlassCard = ({ children, className = '', ...props }) => {
  return (
    <motion.div
      className={`bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl shadow-2xl ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default GlassCard
