import { motion } from 'framer-motion'
import { DocumentTextIcon } from '@heroicons/react/24/outline'

const EmptyState = ({ title, description, icon: Icon = DocumentTextIcon }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4"
    >
      <Icon className="w-16 h-16 text-slate-600 mb-4" />
      <h3 className="text-lg font-medium text-slate-300 mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-slate-500 text-center max-w-sm">{description}</p>
      )}
    </motion.div>
  )
}

export default EmptyState
