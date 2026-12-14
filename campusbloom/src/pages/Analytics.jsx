import { useMemo } from 'react'
import { BarChart3, CalendarCheck, GraduationCap, TriangleAlert } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { ATTENDANCE_THRESHOLD, DEPARTMENTS } from '../utils/constants'
import { belowThreshold, countBy, overallRate, ratesByStudent, recentDays } from '../utils/stats'
import { DepartmentChart, Donut, WeeklyAttendanceChart, useChartColors } from '../components/Charts'
import DemoNotice, { DemoTag } from '../components/DemoNotice'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import StudentTable from '../components/StudentTable'
import { useStudentDialogs } from '../components/StudentDialogs'

export default function Analytics() {
  const { students, attendance, navigate } = useApp()
  const colors = useChartColors()
  const dialogs = useStudentDialogs()

  const rates = useMemo(() => ratesByStudent(attendance, students), [attendance, students])
  const days = useMemo(() => recentDays(attendance, students), [attendance, students])
  const average = overallRate(attendance, students)
  const low = belowThreshold(students, rates)

  const byDepartment = countBy(students, 'department')
  const departmentData = DEPARTMENTS.map((name) => ({ name, value: byDepartment[name] || 0 }))
  const statusCounts = countBy(students, 'status')
  const activeCount = statusCounts.Active || 0

  if (students.length === 0) {
    return (
      <div className="page">
        <PageHeader title="Analytics" description="See how your campus is doing." />
        <section className="panel">
          <EmptyState icon={BarChart3} title="Nothing to chart yet" text="Charts are built from your student and attendance records. Add some to get started.">
            <button type="button" className="btn btn-primary" onClick={() => navigate('registration')}>Register a student</button>
          </EmptyState>
        </section>
      </div>
    )
  }

  return (
    <div className="page">
      <PageHeader title="Analytics" description="Every chart here is calculated from the records saved in this browser.">
        <DemoTag />
      </PageHeader>
      <DemoNotice />

      <section className="stat-grid" aria-label="Key numbers">
        <StatCard icon={CalendarCheck} tone="violet" label="Average attendance" value={average} suffix="%" hint={average == null ? 'No attendance saved yet' : 'Across all saved days'} />
        <StatCard icon={TriangleAlert} tone="lavender" label={`Below ${ATTENDANCE_THRESHOLD}% attendance`} value={low.length} hint={low.length ? 'Worth a conversation' : 'Everyone is on track'} />
        <StatCard icon={GraduationCap} tone="green" label="Active students" value={activeCount} hint={`${Math.round((activeCount / students.length) * 100)}% of all students`} />
        <StatCard icon={BarChart3} tone="blue" label="Departments in use" value={Object.keys(byDepartment).length} hint={`${students.length} students in total`} />
      </section>

      <div className="split">
        <section className="panel">
          <div className="panel-head"><div><h2>Weekly attendance</h2><p>Attendance rate for the last {days.length || 7} saved days. The dashed line marks {ATTENDANCE_THRESHOLD}%.</p></div></div>
          {days.length ? <WeeklyAttendanceChart days={days} /> : <EmptyState icon={CalendarCheck} title="No attendance saved yet" text="Save attendance for a day and this chart will fill in." />}
        </section>
        <section className="panel">
          <h2>Attendance percentage</h2>
          <Donut
            label={average == null ? 'No attendance saved yet' : `Overall attendance is ${average} percent`}
            centerValue={average == null ? '—' : `${average}%`}
            centerLabel="overall"
            data={average == null
              ? [{ name: 'Present', value: 0, color: colors.success }, { name: 'Absent', value: 0, color: colors.accent }]
              : [{ name: 'Present', value: average, color: colors.success }, { name: 'Absent', value: 100 - average, color: colors.accent }]}
          />
        </section>
      </div>

      <div className="split split-even">
        <section className="panel">
          <div className="panel-head"><div><h2>Students by department</h2><p>How your students are spread out.</p></div></div>
          <DepartmentChart data={departmentData} />
        </section>
        <section className="panel">
          <div className="panel-head"><div><h2>Active and inactive students</h2><p>Where each registration stands.</p></div></div>
          <Donut
            label={`${activeCount} active, ${statusCounts.Pending || 0} pending, ${statusCounts.Inactive || 0} inactive`}
            centerValue={students.length}
            centerLabel="students"
            data={[
              { name: 'Active', value: activeCount, color: colors.success },
              { name: 'Pending', value: statusCounts.Pending || 0, color: colors.accent },
              { name: 'Inactive', value: statusCounts.Inactive || 0, color: colors.muted },
            ]}
          />
        </section>
      </div>

      <section className="panel">
        <div className="panel-head"><div><h2>Students below {ATTENDANCE_THRESHOLD}% attendance</h2><p>Based on every day you’ve saved.</p></div></div>
        {low.length ? (
          <StudentTable students={low} rates={rates} onView={dialogs.view} onEdit={dialogs.edit} />
        ) : (
          <EmptyState icon={GraduationCap} title="Everyone is on track" text={average == null ? 'Save some attendance and students who fall behind will be listed here.' : `No student is below ${ATTENDANCE_THRESHOLD}% right now.`} />
        )}
      </section>

      {dialogs.element}
    </div>
  )
}
