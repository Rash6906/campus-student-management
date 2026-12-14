export default function EmptyState({ icon: Icon, title, text, children }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><Icon size={28} strokeWidth={1.75} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
    </div>
  )
}
