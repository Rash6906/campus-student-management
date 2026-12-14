import { useMemo, useState } from 'react'
import { Check, CheckCheck, Download, RotateCcw, Save, Search, Users, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { downloadCsv } from '../utils/csv'
import { formatLongDate, formatShortDate, toISODate } from '../utils/dates'
import { recentDays, summariseDay } from '../utils/stats'
import Avatar from '../components/Avatar'
import { Donut, WeeklyAttendanceChart, useChartColors } from '../components/Charts'
import { DemoTag } from '../components/DemoNotice'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'

const sameMarks = (a, b) => {
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every((k) => a[k] === b[k])
}

export default function Attendance() {
  const { students, attendance, saveAttendance, toast, navigate } = useApp()
  const colors = useChartColors()
  const today = toISODate()

  const [date, setDate] = useState(today)
  const [drafts, setDrafts] = useState({}) // unsaved marks, kept per date: { '2026-06-12': { id: 'Present' } }
  const [query, setQuery] = useState('')

  const saved = attendance[date] || {}
  const marks = drafts[date] ?? saved
  const dirty = date in drafts && !sameMarks(drafts[date], saved)

  const summary = summariseDay(marks, students)
  const days = useMemo(() => recentDays(attendance, students), [attendance, students])
  const history = useMemo(
    () => Object.keys(attendance).sort().reverse().map((d) => ({ date: d, ...summariseDay(attendance[d], students) })).filter((d) => d.present + d.absent > 0),
    [attendance, students],
  )

  const visible = students.filter((s) => {
    const text = query.trim().toLowerCase()
    return !text || s.name.toLowerCase().includes(text) || s.id.toLowerCase().includes(text)
  })

  const edit = (change) => setDrafts((d) => ({ ...d, [date]: change({ ...(d[date] ?? saved) }) }))
  const setMark = (id, value) => edit((m) => { if (m[id] === value) delete m[id]; else m[id] = value; return m })
  const markEveryone = (value) => edit((m) => { visible.forEach((s) => { m[s.id] = value }); return m })
  const clearMarks = () => edit(() => ({}))

  const save = () => {
    saveAttendance(date, marks)
    setDrafts(({ [date]: _done, ...rest }) => rest)
    toast(`Attendance saved for ${formatShortDate(date)}.`)
  }

  const exportDay = () => {
    const record = attendance[date] || {}
    downloadCsv(`attendance-${date}.csv`, [
      ['Date', 'Student ID', 'Student name', 'Department', 'Status'],
      ...students.map((s) => [date, s.id, s.name, s.department, record[s.id] || 'Not marked']),
    ])
    toast(dirty ? 'Downloaded the saved records. Your unsaved changes were not included.' : `Downloaded attendance for ${formatShortDate(date)}.`)
  }

  const exportAll = () => {
    const rows = []
    for (const d of Object.keys(attendance).sort()) {
      for (const s of students) {
        if (attendance[d][s.id]) rows.push([d, s.id, s.name, s.department, attendance[d][s.id]])
      }
    }
    downloadCsv(`attendance-all-records-${today}.csv`, [['Date', 'Student ID', 'Student name', 'Department', 'Status'], ...rows])
    toast(`Downloaded ${rows.length} attendance records.`)
  }

  if (students.length === 0) {
    return (
      <div className="page">
        <PageHeader title="Attendance" description="Mark who’s here and who’s away." />
        <section className="panel">
          <EmptyState icon={Users} title="No students to mark" text="Register students first, then come back to take attendance.">
            <button type="button" className="btn btn-primary" onClick={() => navigate('registration')}>Register a student</button>
          </EmptyState>
        </section>
      </div>
    )
  }

  return (
    <div className="page">
      <PageHeader title="Attendance" description="Mark who’s here and who’s away, then save the day.">
        <label className="date-picker">
          <span>Date</span>
          <input type="date" value={date} max={today} onChange={(e) => e.target.value && setDate(e.target.value)} />
        </label>
        <button type="button" className="btn btn-secondary" onClick={exportDay}><Download size={18} /> Export this day</button>
        <button type="button" className="btn btn-secondary" onClick={exportAll} disabled={!history.length}><Download size={18} /> Export all</button>
      </PageHeader>

      <section className="stat-grid" aria-label={`Summary for ${formatLongDate(date)}`}>
        <StatCard icon={Check} tone="green" label="Present" value={summary.present} />
        <StatCard icon={X} tone="violet" label="Absent" value={summary.absent} />
        <StatCard icon={Users} tone="lavender" label="Not marked yet" value={summary.unmarked} />
        <StatCard icon={CheckCheck} tone="blue" label="Attendance rate" value={summary.rate} suffix="%" hint={summary.rate == null ? 'Mark students to see this' : `Of ${summary.present + summary.absent} marked`} />
      </section>

      <div className="split">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>{formatLongDate(date)}</h2>
              <p>{date === today ? 'Today’s register.' : 'Past register.'} Select Present or Absent for each student.</p>
            </div>
            {dirty && <span className="unsaved">Unsaved changes</span>}
          </div>

          <div className="attendance-tools">
            <div className="search-box">
              <Search size={19} />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a student" aria-label="Find a student" />
            </div>
            <button type="button" className="btn btn-secondary btn-small" onClick={() => markEveryone('Present')}><CheckCheck size={16} /> All present</button>
            <button type="button" className="btn btn-secondary btn-small" onClick={clearMarks}><RotateCcw size={16} /> Clear</button>
          </div>

          {visible.length ? (
            <ul className="roll">
              {visible.map((s) => (
                <li key={s.id}>
                  <Avatar name={s.name} photo={s.photo} size={42} />
                  <div className="roll-info">
                    <strong>{s.name}</strong>
                    <span className="cell-sub">{s.id} · {s.department}</span>
                  </div>
                  {s.status !== 'Active' && <StatusBadge status={s.status} />}
                  <div className="segmented" role="group" aria-label={`Attendance for ${s.name}`}>
                    <button type="button" className="seg seg-present" aria-pressed={marks[s.id] === 'Present'} onClick={() => setMark(s.id, 'Present')}><Check size={16} /> Present</button>
                    <button type="button" className="seg seg-absent" aria-pressed={marks[s.id] === 'Absent'} onClick={() => setMark(s.id, 'Absent')}><X size={16} /> Absent</button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={Search} title="No one matches that search" text="Try a different name or ID." />
          )}

          <div className="save-bar">
            <p>{dirty ? 'You have changes that haven’t been saved.' : Object.keys(saved).length ? 'This day’s attendance is saved.' : 'Nothing saved for this day yet.'}</p>
            <button type="button" className="btn btn-primary" onClick={save} disabled={!dirty}><Save size={18} /> Save attendance</button>
          </div>
        </section>

        <div className="stack">
          <section className="panel">
            <h2>This day at a glance</h2>
            <Donut
              label={`Attendance on ${formatLongDate(date)}: ${summary.present} present, ${summary.absent} absent, ${summary.unmarked} not marked`}
              centerValue={summary.rate == null ? '—' : `${summary.rate}%`}
              centerLabel="present"
              data={[
                { name: 'Present', value: summary.present, color: colors.success },
                { name: 'Absent', value: summary.absent, color: colors.accent },
                { name: 'Not marked', value: summary.unmarked, color: colors.muted },
              ]}
            />
          </section>

          <section className="panel">
            <h2>Saved days</h2>
            <p className="muted">Pick a day to open its register.</p>
            {history.length ? (
              <ul className="history">
                {history.slice(0, 8).map((d) => (
                  <li key={d.date}>
                    <button type="button" className={d.date === date ? 'is-current' : ''} onClick={() => setDate(d.date)}>
                      <span>{formatShortDate(d.date)}</span>
                      <b>{d.rate}%</b>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">No days saved yet.</p>
            )}
          </section>
        </div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>Attendance over time</h2>
            <p>Bars in violet are days below 75%.</p>
          </div>
          <DemoTag />
        </div>
        {days.length ? <WeeklyAttendanceChart days={days} height={260} /> : <p className="muted">The chart appears after you save attendance for a day.</p>}
      </section>
    </div>
  )
}
