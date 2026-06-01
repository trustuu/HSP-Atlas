import TopNav from './TopNav'
import SoftGlowBackground from '../components/common/SoftGlowBackground'

const AppLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <SoftGlowBackground />
      <TopNav />
      <main className="pt-16 pb-8 min-h-screen">
        {children}
      </main>
    </div>
  )
}

export default AppLayout
