import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'
import PrimaryButton from '../../components/common/PrimaryButton'
import { HomeIcon } from '@heroicons/react/24/outline'

const NotFound = () => {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-8xl font-bold text-amber-300/30 mb-6">
              404
            </div>
            <h1 className="text-3xl font-bold text-amber-50 mb-4">
              页面未找到
            </h1>
            <p className="text-slate-300 mb-8 leading-relaxed">
              你访问的页面不存在或已被移除。<br />
              请检查链接是否正确，或返回首页继续探索。
            </p>
            <Link to="/">
              <PrimaryButton className="inline-flex items-center gap-2">
                <HomeIcon className="w-5 h-5" />
                返回首页
              </PrimaryButton>
            </Link>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  )
}

export default NotFound
