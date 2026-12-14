import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, CalendarCheck, Clock3, GraduationCap, IdCard, TriangleAlert, UserPlus, Users } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { ATTENDANCE_THRESHOLD } from '../utils/constants'
import { formatLongDate, greetingFor, toISODate } from '../utils/dates'
import { belowThreshold, overallRate, ratesByStudent, recentDays, summariseDay } from '../utils/stats'
import CampusIllustration from '../components/CampusIllustration'
import { WeeklyAttendanceChart } from '../components/Charts'
import DemoNotice, { DemoTag } from '../components/DemoNotice'
import EmptyState from '../components/EmptyState'
import StatCard from '../components/StatCard'
import StudentTable from '../components/StudentTable'
import { useStudentDialogs } from '../components/StudentDialogs'

export default function Dashboard() {
  const { students, attendance, adminName, navigate, updateStudent, toast } = useApp()
  const dialogs = useStudentDialogs()

  const rates = useMemo(() => ratesByStudent(attendance, students), [attendance, students])
  const active = students.filter((s) => s.status === 'Active').length
  const pending = students.filter((s) => s.status === 'Pending').length
  const average = overallRate(attendance, students)
  const days = recentDays(attendance, students)
  const today = summariseDay(attendance[toISODate()], students)
  const takenToday = today.present + today.absent > 0
  const lowAttendance = belowThreshold(students, rates)
  const newest = [...students].sort((a, b) => b.joined.localeCompare(a.joined) || b.id.localeCompare(a.id)).slice(0, 5)

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-text">
          <p className="hero-date">{formatLongDate()}</p>
          <h1>{greetingFor()}, {adminName}!</h1>
          <p className="hero-sub">
            Welcome back to CampusBloom. Everything you need to look after your students is just a click away.
          </p>
          <div className="quick-actions">
            <button type="button" className="btn btn-primary" onClick={() => navigate('registration')}><UserPlus size={18} /> Register a student</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('attendance')}><CalendarCheck size={18} /> Take attendance</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('id-cards')}><IdCard size={18} /> Make an ID card</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('analytics')}><BarChart3 size={18} /> See analytics</button>
          </div>
        </div>
        <div className="hero-art"><CampusIllustration /></div>
      </section>

      <DemoNotice />

      <section className="stat-grid" aria-label="Campus summary">
        <StatCard icon={Users} tone="blue" label="Total students" value={students.length} hint="Registered in CampusBloom" />
        <StatCard icon={GraduationCap} tone="green" label="Active students" value={active} hint={students.length ? `${Math.round((active / students.length) * 100)}% of all students` : 'No students yet'} />
        <StatCard icon={CalendarCheck} tone="violet" label="Average attendance" value={average} suffix="%" hint={average == null ? 'Save attendance to see this' : 'From saved attendance records'} />
        <StatCard icon={Clock3} tone="lavender" label="Pending registrations" value={pending} hint={pending ? 'Waiting for approval' : 'Nothing waiting'} />
      </section>

      <div className="split">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Attendance this week</h2>
              <p>The last {days.length || 7} days you saved attendance for.</p>
            </div>
            <DemoTag />
          </div>
          {days.length ? (
            <WeeklyAttendanceChart days={days} />
          ) : (
            <EmptyState icon={CalendarCheck} title="No attendance saved yet" text="Once you take attendance, the daily results will appear here.">
              <button type="button" className="btn btn-primary" onClick={() => navigate('attendance')}>Take attendance</button>
            </EmptyState>
          )}
        </section>

        <div className="stack">
          <section className="panel">
            <h2>Today’s register</h2>
            {takenToday ? (
              <>
                <p className="big-line"><strong>{today.present}</strong> present, <strong>{today.absent}</strong> absent</p>
                <p className="muted">{today.unmarked > 0 ? `${today.unmarked} student${today.unmarked === 1 ? ' is' : 's are'} not marked yet.` : 'Everyone has been marked.'}</p>
              </>
            ) : (
              <p className="muted">You haven’t taken attendance today.</p>
            )}
            <button type="button" className="btn btn-secondary" onClick={() => navigate('attendance')}>{takenToday ? 'Review attendance' : 'Take attendance'}</button>
          </section>

          <section className="panel">
            <h2>Needs a check-in</h2>
            {lowAttendance.length ? (
              <>
                <p className="muted">Below {ATTENDANCE_THRESHOLD}% attendance:</p>
                <ul className="mini-list">
                  {lowAttendance.slice(0, 3).map((s) => (
                    <li key={s.id}>
                      <button type="button" className="name-button" onClick={() => dialogs.view(s.id)}>{s.name}</button>
                      <span className="text-danger">{rates[s.id]}%</span>
                    </li>
                  ))}
                </ul>
                {lowAttendance.length > 3 && <p className="muted">and {lowAttendance.length - 3} more</p>}
              </>
            ) : (
              <p className="muted"><TriangleAlert size={16} className="inline-icon" /> No one is below {ATTENDANCE_THRESHOLD}% right now.</p>
            )}
          </section>
        </div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>Newest students</h2>
            <p>The most recent registrations.</p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('students')}>View all students</button>
        </div>
        {newest.length ? (
          <StudentTable
            students={newest}
            rates={rates}
            onView={dialogs.view}
            onApprove={(id) => { updateStudent(id, { status: 'Active' }); toast('Registration approved.') }}
          />
        ) : (
          <EmptyState icon={Users} title="No students yet" text="Register your first student to get started.">
            <button type="button" className="btn btn-primary" onClick={() => navigate('registration')}>Register a student</button>
          </EmptyState>
        )}
      </section>

      {dialogs.element}
    </div>
  )
}
