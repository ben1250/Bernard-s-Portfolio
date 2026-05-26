import { useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import BackToTop from './components/ui/BackToTop'
import LoadingScreen from './components/ui/LoadingScreen'
import Home from './pages/Home'
import { useTheme } from './hooks/useTheme'
import { useActiveSection } from './hooks/useActiveSection'
import { navLinks } from './data/navigation'

const sectionIds = navLinks.map((link) => link.id)

export default function App() {
  const { isDark, toggleTheme } = useTheme()
  const activeSection = useActiveSection(sectionIds)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      <div className={isLoading ? 'overflow-hidden h-screen' : ''}>
        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />
        <Home />
        <Footer />
        <BackToTop />
      </div>
    </>
  )
}
