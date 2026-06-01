import { useEffect, useState } from 'react'
import { HashRouter } from 'react-router-dom'
import AppRouter from './router/index'
import LoadingState from './components/common/LoadingState'
import './App.css'

// 暂时禁用云开发，专注于前端页面开发
// 如需启用，取消下面的注释
// import cloudbase from './cloud/cloudbase'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 暂时禁用云开发初始化
    console.log('应用启动（云开发已禁用）')
    
    // 模拟初始化
    setTimeout(() => {
      setLoading(false)
    }, 300)
    
    // 启用云开发时使用下面的代码
    /*
    const initAuth = async () => {
      try {
        console.log('开始初始化云开发...')
        await cloudbase.ensureLogin()
        console.log('云开发初始化成功')
      } catch (error) {
        console.error('云开发初始化失败:', error)
      } finally {
        setLoading(false)
      }
    }
    initAuth()
    */
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <LoadingState message="正在初始化..." />
      </div>
    )
  }

  return (
    <HashRouter>
      <AppRouter />
    </HashRouter>
  )
}

export default App
