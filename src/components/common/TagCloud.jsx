import { motion } from 'framer-motion'

const TagCloud = ({ tags = [], className = '' }) => {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className="px-3 py-1 text-sm bg-emerald-900/30 text-emerald-200 border border-emerald-700/30 rounded-full"
        >
          {tag}
        </motion.span>
      ))}
    </div>
  )
}

export default TagCloud
