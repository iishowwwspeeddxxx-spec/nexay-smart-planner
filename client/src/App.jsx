import { useCallback, useEffect, useState } from 'react'
import Intro from './intro/Intro.jsx'
import Shell from './components/Shell.jsx'

export default function App() {
  const [hasEnteredApp, setHasEnteredApp] = useState(false)

  useEffect(() => {
    const replay = () => setHasEnteredApp(false)
    window.addEventListener('nexay:play-intro', replay)
    return () => window.removeEventListener('nexay:play-intro', replay)
  }, [])

  const enterPlanner = useCallback(() => {
    setHasEnteredApp(true)
    window.scrollTo({ top: 0 })
  }, [])

  if (!hasEnteredApp) return <Intro onEnter={enterPlanner} />

  return <Shell />
}
