import { AnimatePresence, motion } from 'framer-motion'
import { Bell, Menu, Moon, Sun } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { NAV_ITEMS } from '../utils/nav'
import Avatar from './Avatar'

export default function Topbar({ onMenu, menuOpen }) {
  const { route, theme, toggleTheme, unreadCount, adminName } = useApp()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const current = NAV_ITEMS.find((item) => item.path === route.path)

  return (
    <header className="topbar">
      {!isDesktop && (
        <button type="button" className="icon-button" onClick={onMenu} aria-label="Open menu" aria-expanded={menuOpen} aria-controls="sidebar">
          <Menu size={22} />
        </button>
      )}
      <p className="topbar-title">{current?.label}</p>

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              className="icon-swap"
              initial={{ rotate: -60, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 60, opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.span>
          </AnimatePresence>
        </button>

        <a className="icon-button bell" href="#/notifications" aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'} title="Notifications">
          <Bell size={20} />
          {unreadCount > 0 && <span className="bell-dot" />}
        </a>

        <a className="admin-chip" href="#/settings" title="Settings">
          <Avatar name={adminName} size={34} />
          <span>{adminName}</span>
        </a>
      </div>
    </header>
  )
}
