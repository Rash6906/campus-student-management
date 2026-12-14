import { FlaskConical } from 'lucide-react'
import { useApp } from '../context/AppContext'

// Shown wherever numbers come from demonstration records, so nobody mistakes them for real data.
export function DemoTag() {
  const { hasDemoData } = useApp()
  if (!hasDemoData) return null
  return <span className="demo-tag"><FlaskConical size={14} /> Includes demo data</span>
}

export default function DemoNotice() {
  const { hasDemoData, navigate } = useApp()
  if (!hasDemoData) return null
  return (
    <div className="demo-notice">
      <FlaskConical size={20} />
      <p>
        You’re looking at <strong>demonstration data</strong> so there’s something to explore.
        When you’re ready to use CampusBloom for real, remove it in{' '}
        <button type="button" className="link-button" onClick={() => navigate('settings')}>Settings</button>.
      </p>
    </div>
  )
}
