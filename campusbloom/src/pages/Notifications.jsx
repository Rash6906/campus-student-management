import { Bell, CheckCheck, CheckCircle2, Info, Trash2, TriangleAlert } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatDateTime } from '../utils/dates'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'

const ICONS = { success: CheckCircle2, info: Info, warning: TriangleAlert }

export default function Notifications() {
  const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead, clearNotifications, toast } = useApp()

  return (
    <div className="page">
      <PageHeader title="Notifications" description={unreadCount ? `You have ${unreadCount} unread.` : 'You’re all caught up.'}>
        <button type="button" className="btn btn-secondary" onClick={markAllNotificationsRead} disabled={!unreadCount}><CheckCheck size={18} /> Mark all as read</button>
        <button type="button" className="btn btn-secondary" onClick={() => { clearNotifications(); toast('Notifications cleared.') }} disabled={!notifications.length}><Trash2 size={18} /> Clear all</button>
      </PageHeader>

      <section className="panel">
        {notifications.length ? (
          <ul className="notice-list">
            {notifications.map((n) => {
              const Icon = ICONS[n.type] || Info
              return (
                <li key={n.id}>
                  <button type="button" className={`notice${n.read ? '' : ' is-unread'}`} onClick={() => markNotificationRead(n.id)} aria-label={`${n.title}. ${n.read ? 'Read' : 'Unread, select to mark as read'}`}>
                    <span className={`notice-icon notice-${n.type}`}><Icon size={20} /></span>
                    <span className="notice-text">
                      <strong>{n.title}</strong>
                      <span>{n.body}</span>
                      <time dateTime={n.time}>{formatDateTime(n.time)}</time>
                    </span>
                    {!n.read && <i className="unread-dot" aria-hidden="true" />}
                  </button>
                </li>
              )
            })}
          </ul>
        ) : (
          <EmptyState icon={Bell} title="No notifications" text="Updates about registrations and attendance will show up here." />
        )}
      </section>
    </div>
  )
}
