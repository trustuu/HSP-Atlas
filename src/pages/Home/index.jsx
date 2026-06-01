import AppLayout from '../../layouts/AppLayout'
import HeroSection from './components/HeroSection'
import ExplorationSection from './components/ExplorationSection'
import DisclaimerNote from './components/DisclaimerNote'

const Home = () => {
  return (
    <AppLayout>
      <HeroSection />
      <ExplorationSection />
      <DisclaimerNote />
    </AppLayout>
  )
}

export default Home
