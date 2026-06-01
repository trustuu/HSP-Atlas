import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import GlassCard from '../../components/common/GlassCard'
import TransitionShell from './components/TransitionShell'
import { mockTransitionGroup } from './mockTransitionLab'

const JoinTransitionLabPage = () => {
  const navigate = useNavigate()
  const [groupCode, setGroupCode] = useState(mockTransitionGroup.groupCode)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const normalizedCode = groupCode.trim().toUpperCase()

    if (normalizedCode !== mockTransitionGroup.groupCode) {
      setError('暂时没有找到这个探索局，请确认编号是否正确。')
      return
    }

    setError('')
    navigate(`/transition-lab/session/${normalizedCode}/profile`)
  }

  return (
    <TransitionShell>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <p className="text-amber-300/70 text-xs tracking-[0.24em] mb-3">
          LIFE TRANSITION LAB
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-amber-50 mb-4">
          30次人生转向探索局
        </h1>
        <p className="text-slate-300 leading-relaxed">
          输入主持人提供的探索编号，进入本次小组体验。
        </p>
      </motion.div>

      <GlassCard className="p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm text-amber-100/80 mb-3">
              探索编号
            </label>
            <input
              value={groupCode}
              onChange={(event) => {
                setGroupCode(event.target.value)
                setError('')
              }}
              placeholder="请输入探索编号"
              className="w-full min-h-[52px] rounded-2xl bg-slate-950/40 border border-white/10 px-4 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-amber-500/50"
            />
          </div>

          {error && (
            <p className="rounded-2xl border border-red-400/20 bg-red-950/30 px-4 py-3 text-sm text-red-100">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] px-6 py-3 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-amber-50 font-medium rounded-2xl shadow-lg transition-all duration-300"
          >
            开始测试
          </button>
        </form>

        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-white/5 px-3 py-4">
            <p className="text-xs text-slate-500 mb-1">时长</p>
            <p className="text-sm text-slate-200">{mockTransitionGroup.duration}</p>
          </div>
          <div className="rounded-2xl bg-white/5 px-3 py-4">
            <p className="text-xs text-slate-500 mb-1">人数</p>
            <p className="text-sm text-slate-200">{mockTransitionGroup.participantLimit}</p>
          </div>
          <div className="rounded-2xl bg-white/5 px-3 py-4">
            <p className="text-xs text-slate-500 mb-1">编号</p>
            <p className="text-sm text-slate-200">{mockTransitionGroup.groupCode}</p>
          </div>
        </div>
      </GlassCard>
    </TransitionShell>
  )
}

export default JoinTransitionLabPage
