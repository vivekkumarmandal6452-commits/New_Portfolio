import { MotionConfig } from 'framer-motion'
import { CustomCursor } from './components/CustomCursor'
import { QuickMenu } from './components/QuickMenu'
import { Home } from './pages/Home'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <QuickMenu />
      <Home />
    </MotionConfig>
  )
}

export default App
