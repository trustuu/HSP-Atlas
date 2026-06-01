import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import GlassCard from '../../components/common/GlassCard'
import TransitionShell from './components/TransitionShell'
import {
  defaultTransitionProfile,
  identityOptions,
  intensityOptions,
  mockTransitionGroup,
  profileStatusOptions,
} from './mockTransitionLab'

const RadioGroup = ({ label, options, value, onChange }) => (
  <div>
    <p className="text-sm text-amber-100/80 mb-3">{label}</p>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`min-h-[42px] rounded-2xl border px-3 text-sm transition-all ${
            value === option
              ? 'border-amber-400/50 bg-amber-900/30 text-amber-50'
              : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  </div>
)

const ParticipantProfilePage = () => {
  const navigate = useNavigate()
  const { groupCode = mockTransitionGroup.groupCode } = useParams()
  const [profile, setProfile] = useState(defaultTransitionProfile)
  const hasPreviousSession = Boolean(localStorage.getItem(`transition_lab_session_${groupCode}`))

  const updateProfile = (key, value) => {
    setProfile((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const sessionProfile = {
      nickname: profile.nickname,
      currentState: profile.status,
      currentRole: profile.identity,
      mainConfusion: profile.confusion,
      expectedOutcome: profile.expectation,
      preferredIntensity: profile.intensity,
    }
    const nextSession = {
      groupCode,
      currentModuleIndex: 0,
      answersByModule: {},
      insightsByModule: {},
      insightCountByModule: {},
      completedModules: [],
      profile: sessionProfile,
      startedAt: new Date().toISOString(),
    }

    localStorage.setItem(`transition_lab_profile_${groupCode}`, JSON.stringify(profile))
    localStorage.setItem(`transition_lab_session_${groupCode}`, JSON.stringify(nextSession))
    localStorage.setItem(`transition_lab_answers_${groupCode}`, JSON.stringify([]))
    localStorage.setItem(`transition_lab_insights_${groupCode}`, JSON.stringify({}))
    navigate(`/transition-lab/session/${groupCode}/explore`)
  }

  return (
    <TransitionShell maxWidth="max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <p className="text-amber-300/70 text-xs tracking-[0.24em] mb-3">
          {groupCode}
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-amber-50 mb-3">
          进入探索前，先留下一点此刻的你
        </h1>
        <p className="text-slate-300 leading-relaxed">
          这些信息只用于当前前端模拟体验，帮助后面的转向地图更贴近你的状态。
        </p>
        {hasPreviousSession && (
          <p className="mt-4 rounded-2xl border border-amber-300/15 bg-amber-300/10 px-4 py-3 text-sm text-amber-100/80">
            检测到上次测试记录。重新进入探索后，将从第一组开始。
          </p>
        )}
      </motion.div>

      <GlassCard className="p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-7">
          <div>
            <label className="block text-sm text-amber-100/80 mb-3">昵称</label>
            <input
              value={profile.nickname}
              onChange={(event) => updateProfile('nickname', event.target.value)}
              placeholder="例如：小雨"
              className="w-full min-h-[48px] rounded-2xl bg-slate-950/40 border border-white/10 px-4 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-amber-500/50"
            />
          </div>

          <RadioGroup
            label="当前状态"
            options={profileStatusOptions}
            value={profile.status}
            onChange={(value) => updateProfile('status', value)}
          />

          <RadioGroup
            label="当前身份"
            options={identityOptions}
            value={profile.identity}
            onChange={(value) => updateProfile('identity', value)}
          />

          <div>
            <label className="block text-sm text-amber-100/80 mb-3">主要困惑</label>
            <textarea
              value={profile.confusion}
              onChange={(event) => updateProfile('confusion', event.target.value)}
              placeholder="比如：不满意现在的工作，但不知道下一步能做什么。"
              rows={4}
              className="w-full rounded-2xl bg-slate-950/40 border border-white/10 p-4 text-slate-100 placeholder:text-slate-600 resize-none focus:outline-none focus:border-amber-500/50"
            />
          </div>

          <div>
            <label className="block text-sm text-amber-100/80 mb-3">期待收获</label>
            <textarea
              value={profile.expectation}
              onChange={(event) => updateProfile('expectation', event.target.value)}
              placeholder="比如：希望看清自己的方向，并认识一些同频的人。"
              rows={4}
              className="w-full rounded-2xl bg-slate-950/40 border border-white/10 p-4 text-slate-100 placeholder:text-slate-600 resize-none focus:outline-none focus:border-amber-500/50"
            />
          </div>

          <div>
            <p className="text-sm text-amber-100/80 mb-3">探索强度</p>
            <div className="grid md:grid-cols-3 gap-3">
              {intensityOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateProfile('intensity', option.value)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    profile.intensity === option.value
                      ? 'border-amber-400/50 bg-amber-900/30'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <p className="text-amber-50 font-medium mb-2">{option.value}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{option.description}</p>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] px-6 py-3 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-amber-50 font-medium rounded-2xl shadow-lg transition-all duration-300"
          >
            进入探索
          </button>
        </form>
      </GlassCard>
    </TransitionShell>
  )
}

export default ParticipantProfilePage
