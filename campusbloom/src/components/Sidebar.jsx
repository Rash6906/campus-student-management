import { AnimatePresence, motion } from 'framer-motion'
import { PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { NAV_ITEMS } from '../utils/nav'
import { Logo } from './Logo'

export default function Sidebar({ mobileOpen, onClose }) {
  const { route, sidebarCollapsed, setSidebarCollapsed, unreadCount } = useApp()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const collapsed = isDesktop && sidebarCollapsed

  // On desktop the sidebar changes width. On phones it slides in from the left.
  const animateTo = isDesktop
    ? { width: collapsed ? 84 : 272, x: 0, visibility: 'visible' }
    : mobileOpen
      ? { width: 288, x: 0, visibility: 'visible' }
      : { width: 288, x: -300, transitionEnd: { visibility: 'hidden' } }

  return (
    <>
      <AnimatePresence>
        {!isDesktop && mobileOpen && (
          <motion.div className="scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
        )}
      </AnimatePresence>

      <motion.aside
        id="sidebar"
        className={`sidebar${collapsed ? ' is-collapsed' : ''}`}
        aria-label="Main navigation"
        initial={false}
        animate={animateTo}
        transition={{ type: 'spring', stiffness: 340, damping: 36 }}
      >
        <div className="sidebar-head">
          <Logo compact={collapsed} />
          {!isDesktop && (
            <button type="button" className="icon-button" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
          )}
        </div>

        <nav>
          <ul>
            {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
              const active = route.path === path
              return (
                <li key={path}>
                  <a
                    href={`#/${path}`}
                    className={`nav-item${active ? ' is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    aria-label={collapsed ? label : undefined}
                    title={collapsed ? label : undefined}
                    onClick={onClose}
                  >
                    {active && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                    <Icon size={21} strokeWidth={2} />
                    {!collapsed && <span className="nav-label">{label}</span>}
                    {path === 'notifications' && unreadCount > 0 && (
                      <span className="nav-count" aria-label={`${unreadCount} unread`}>{unreadCount}</span>
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="sidebar-foot">
          {!collapsed && <p className="sidebar-note">Your records are saved in this browser on this device only.</p>}
          {isDesktop && (
            <button
              type="button"
              className="nav-item"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : undefined}
            >
              {collapsed ? <PanelLeftOpen size={21} /> : <PanelLeftClose size={21} />}
              {!collapsed && <span className="nav-label">Collapse</span>}
            </button>
          )}
        </div>
      </motion.aside>
    </>
  )
}
