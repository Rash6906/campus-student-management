import { useState } from 'react'
import { CheckCircle2, IdCard, UserPlus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatLongDate } from '../utils/dates'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import StatusBadge from '../components/StatusBadge'
import Avatar from '../components/Avatar'
import StudentForm from '../components/StudentForm'
import { useStudentDialogs } from '../components/StudentDialogs'

export default function Registration() {
  const { students, addStudent, navigate, toast } = useApp()
  const dialogs = useStudentDialogs()
  const [created, setCreated] = useState(null)
  const [formKey, setFormKey] = useState(0) // changing this key gives us a fresh, empty form

  const latest = [...students].sort((a, b) => b.joined.localeCompare(a.joined) || b.id.localeCompare(a.id)).slice(0, 5)

  return (
    <div className="page">
      <PageHeader title="Student registration" description="Add a new student. We’ll create their ID automatically." />

      <div className="split split-even">
        <section className="panel">
          {created ? (
            <div className="success-card" role="status">
              <div className="success-icon"><CheckCircle2 size={34} /></div>
              <h2>{created.name} is registered</h2>
              <p>Their student ID is</p>
              <code className="big-id">{created.id}</code>
              <p className="muted">The registration is saved as <strong>Pending</strong>. Approve it from the Students page when you’re ready.</p>
              <div className="success-actions">
                <button type="button" className="btn btn-primary" onClick={() => { setCreated(null); setFormKey((k) => k + 1) }}><UserPlus size={18} /> Register another</button>
                <button type="button" className="btn btn-secondary" onClick={() => navigate('id-cards', { student: created.id })}><IdCard size={18} /> Make ID card</button>
              </div>
            </div>
          ) : (
            <>
              <h2>New student</h2>
              <StudentForm
                key={formKey}
                submitLabel="Register student"
                onSubmit={(values) => {
                  const student = addStudent(values)
                  setCreated(student)
                  toast(`Registration complete. ID: ${student.id}`)
                }}
              />
            </>
          )}
        </section>

        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Recent registrations</h2>
              <p>Select a student to update their details.</p>
            </div>
          </div>
          {latest.length ? (
            <ul className="recent-list">
              {latest.map((s) => (
                <li key={s.id}>
                  <Avatar name={s.name} photo={s.photo} />
                  <div className="recent-info">
                    <button type="button" className="name-button" onClick={() => dialogs.view(s.id)}>{s.name}</button>
                    <span className="cell-sub">{s.id} · Registered {formatLongDate(s.joined)}</span>
                  </div>
                  <StatusBadge status={s.status} />
                  <button type="button" className="btn btn-secondary btn-small" onClick={() => dialogs.edit(s.id)}>Edit</button>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={UserPlus} title="No registrations yet" text="Students you register will show up here." />
          )}
        </section>
      </div>

      {dialogs.element}
    </div>
  )
}
