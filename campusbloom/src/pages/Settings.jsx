import { useState } from 'react'
import { Database, Download, Monitor, Moon, RotateCcw, Sun, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ConfirmDialog from '../components/ConfirmDialog'
import PageHeader from '../components/PageHeader'

const THEMES = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'Same as device', icon: Monitor },
]

export default function Settings() {
  const { settings, setSettings, themePref, setThemePref, students, hasDemoData, resetToDemo, clearAllData, downloadBackup } = useApp()
  const [confirm, setConfirm] = useState(null) // 'reset' | 'clear' | null

  return (
    <div className="page">
      <PageHeader title="Settings" description="Make CampusBloom feel like yours." />

      <div className="settings-grid">
        <section className="panel">
          <h2>Your name</h2>
          <p className="muted">Used in the greeting on your dashboard.</p>
          <label className="stacked-label" htmlFor="admin-name">Display name</label>
          <input id="admin-name" value={settings.adminName} maxLength={30} onChange={(e) => setSettings({ ...settings, adminName: e.target.value })} placeholder="Admin" />
        </section>

        <section className="panel">
          <h2>Appearance</h2>
          <p className="muted">Choose how CampusBloom looks.</p>
          <div className="theme-options" role="radiogroup" aria-label="Theme">
            {THEMES.map(({ value, label, icon: Icon }) => (
              <button key={value} type="button" role="radio" aria-checked={themePref === value} className={`theme-option${themePref === value ? ' is-selected' : ''}`} onClick={() => setThemePref(value)}>
                <Icon size={22} />
                {label}
              </button>
            ))}
          </div>
        </section>

        <section className="panel settings-wide">
          <h2>Your data</h2>
          <p className="muted">
            <Database size={16} className="inline-icon" /> Everything is stored in this browser on this device. There is no account, login or cloud sync,
            so clearing your browser data will erase it. Download a backup now and then.
          </p>
          <div className="button-row">
            <button type="button" className="btn btn-secondary" onClick={downloadBackup}><Download size={18} /> Download backup (JSON)</button>
            <button type="button" className="btn btn-secondary" onClick={() => setConfirm('reset')}><RotateCcw size={18} /> Restore demo data</button>
            <button type="button" className="btn btn-ghost-danger" onClick={() => setConfirm('clear')} disabled={!students.length}><Trash2 size={18} /> Delete all records</button>
          </div>
          {hasDemoData && <p className="muted">Tip: use “Delete all records” to remove the demonstration students before you start entering your own.</p>}
        </section>
      </div>

      <ConfirmDialog
        open={confirm === 'reset'}
        title="Restore the demo data?"
        message="This replaces all current students and attendance with the demonstration records. Your own changes will be lost."
        confirmLabel="Restore demo data"
        onCancel={() => setConfirm(null)}
        onConfirm={() => { resetToDemo(); setConfirm(null) }}
      />
      <ConfirmDialog
        open={confirm === 'clear'}
        title="Delete every record?"
        message="All students, attendance and notifications will be removed from this browser. This can’t be undone, so download a backup first if you might need it."
        confirmLabel="Yes, delete everything"
        onCancel={() => setConfirm(null)}
        onConfirm={() => { clearAllData(); setConfirm(null) }}
      />
    </div>
  )
}
