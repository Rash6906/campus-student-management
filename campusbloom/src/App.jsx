import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { AppProvider, useApp } from './context/AppContext'
import Sidebar from './components/Sidebar'
import Toasts from './components/Toasts'
import Topbar from './components/Topbar'
import Analytics from './pages/Analytics'
import Attendance from './pages/Attendance'
import Dashboard from './pages/Dashboard'
import IDCards from './pages/IDCards'
import Notifications from './pages/Notifications'
import Registration from './pages/Registration'
import Settings from './pages/Settings'
import Students from './pages/Students'

const PAGE_COMPONENTS = {
  dashboard: Dashboard,
  students: Students,
  registration: Registration,
  attendance: Attendance,
  'id-cards': IDCards,
  analytics: Analytics,
  notifications: Notifications,
  settings: Settings,
}

function Shell() {
  const { route } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)
  const Page = PAGE_COMPONENTS[route.path]

  // Start each page at the top, and close the phone menu when you move to another page.
  useEffect(() => {
    window.scrollTo(0, 0)
    setMenuOpen(false)
  }, [route.path])

  // Close the phone menu with the Esc key.
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <div className="shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <Sidebar mobileOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="main">
        <Topbar onMenu={() => setMenuOpen(true)} menuOpen={menuOpen} />
        <main id="main" className="content" tabIndex={-1}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={route.path}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <Page />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <Toasts />
    </div>
  )
}

export default function App() {
  return (
    // "user" means: if the device is set to reduce motion, Framer Motion skips movement animations.
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <Shell />
      </AppProvider>
    </MotionConfig>
  )
}
