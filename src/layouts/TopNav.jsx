import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const TopNav = () => {
  const location = useLocation()
  const [showLoginModal, setShowLoginModal] = useState(false)
  
  const navItems = [
    { path: '/', label: '首页' },
  ]

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-xl font-semibold text-amber-100"
              >
                HSP Atlas
              </motion.div>
            </Link>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-6">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="relative group"
                  >
                    <motion.span
                      className={`text-sm font-medium transition-colors ${
                        isActive(item.path)
                          ? 'text-amber-200'
                          : 'text-slate-300 hover:text-amber-100'
                      }`}
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 0 }}
                    >
                      {item.label}
                    </motion.span>
                    {isActive(item.path) && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-amber-400/60"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowLoginModal(true)}
                className="px-4 py-1.5 text-sm text-slate-300 hover:text-amber-100 transition-colors"
              >
                登录
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {showLoginModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLoginModal(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-slate-900/95 border border-white/10 rounded-2xl p-6 max-w-sm w-full text-center">
                <h3 className="text-lg font-medium text-amber-100 mb-2">
                  登录功能
                </h3>
                <p className="text-slate-400 text-sm mb-6">
                  登录功能正在开发中，敬请期待。
                </p>
                <button
                  onClick={() => setShowLoginModal(false)}
                  className="px-6 py-2 bg-amber-700/80 hover:bg-amber-600 text-amber-50 rounded-lg transition-colors"
                >
                  知道了
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default TopNav