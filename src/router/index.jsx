import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import InnerExploration from '../pages/InnerExploration'
import IntroPage from '../pages/InnerExploration/IntroPage'
import DailyQuestionPage from '../pages/InnerExploration/DailyQuestionPage'
import DailyReflectionPage from '../pages/InnerExploration/DailyReflectionPage'
import ProgressPage from '../pages/InnerExploration/ProgressPage'
import FinalReportPage from '../pages/InnerExploration/FinalReportPage'
import JoinTransitionLabPage from '../pages/TransitionLab/JoinTransitionLabPage'
import ParticipantProfilePage from '../pages/TransitionLab/ParticipantProfilePage'
import TransitionExplorePage from '../pages/TransitionLab/TransitionExplorePage'
import TransitionResultPage from '../pages/TransitionLab/TransitionResultPage'
import HostGroupSummaryPage from '../pages/TransitionLab/HostGroupSummaryPage'
import NotFound from '../pages/NotFound'

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/exploration" element={<InnerExploration />} />
      <Route path="/exploration/intro" element={<IntroPage />} />
      <Route path="/exploration/question" element={<DailyQuestionPage />} />
      <Route path="/exploration/reflection" element={<DailyReflectionPage />} />
      <Route path="/exploration/progress" element={<ProgressPage />} />
      <Route path="/exploration/report" element={<FinalReportPage />} />
      <Route path="/transition-lab/join" element={<JoinTransitionLabPage />} />
      <Route path="/transition-lab/session/:groupCode/profile" element={<ParticipantProfilePage />} />
      <Route path="/transition-lab/session/:groupCode/explore" element={<TransitionExplorePage />} />
      <Route path="/transition-lab/session/:groupCode/result" element={<TransitionResultPage />} />
      <Route path="/transition-lab/host/:groupCode/summary" element={<HostGroupSummaryPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRouter
