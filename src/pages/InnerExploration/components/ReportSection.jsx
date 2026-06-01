import { motion } from 'framer-motion'

const ReportSection = ({ title, content, items }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <h3 className="text-xl font-semibold text-amber-100 mb-4">
        {title}
      </h3>

      {content && (
        <p className="text-slate-300 leading-relaxed mb-4">
          {content}
        </p>
      )}

      {items && items.length > 0 && (
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-800/50 flex items-center justify-center mt-0.5">
                <span className="text-xs text-slate-500">{index + 1}</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {item}
              </p>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  )
}

export default ReportSection
