import { motion } from 'framer-motion'
import AnimatedNumber from './AnimatedNumber'

// tone: 'blue' | 'violet' | 'green' | 'lavender'
export default function StatCard({ icon: Icon, label, value, suffix = '', hint, tone = 'blue' }) {
  return (
    <motion.article className="stat-card" whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 320, damping: 22 }}>
      <div className={`stat-icon tone-${tone}`}><Icon size={22} strokeWidth={2} /></div>
      <div className="stat-value"><AnimatedNumber value={value} suffix={suffix} /></div>
      <div className="stat-label">{label}</div>
      {hint && <div className="stat-hint">{hint}</div>}
    </motion.article>
  )
}
