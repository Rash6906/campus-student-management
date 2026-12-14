import { useMemo, useRef, useState } from 'react'
import { UserPlus, Save } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { BLOOD_GROUPS, DEPARTMENTS, STATUSES, YEARS } from '../utils/constants'
import { generateStudentId } from '../utils/ids'
import { validateStudent } from '../utils/validate'
import Field from './Field'

const EMPTY = { name: '', email: '', phone: '', department: '', year: '', blood: '' }

// Used for both registering a new student and editing an existing one.
export default function StudentForm({ student, onSubmit, onCancel, submitLabel }) {
  const { students } = useApp()
  const editing = Boolean(student)
  const formRef = useRef(null)

  const [values, setValues] = useState(() =>
    editing
      ? { name: student.name, email: student.email, phone: student.phone, department: student.department, year: student.year, blood: student.blood, status: student.status }
      : EMPTY,
  )
  const [errors, setErrors] = useState({})

  const nextId = useMemo(() => generateStudentId(students), [students])

  const change = (key) => (event) => {
    setValues((v) => ({ ...v, [key]: event.target.value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validateStudent(values, students, student?.id)
    setErrors(found)
    const firstProblem = Object.keys(found)[0]
    if (firstProblem) {
      formRef.current?.querySelector(`[name="${firstProblem}"]`)?.focus()
      return
    }
    onSubmit(values)
  }

  return (
    <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
      <div className="id-preview">
        <span>{editing ? 'Student ID' : 'ID that will be created'}</span>
        <code>{editing ? student.id : nextId}</code>
      </div>

      <Field label="Full name" error={errors.name}>
        {(p) => <input {...p} name="name" value={values.name} onChange={change('name')} placeholder="e.g. Priya Kumar" autoComplete="off" />}
      </Field>

      <div className="form-row">
        <Field label="Student email" error={errors.email}>
          {(p) => <input {...p} name="email" type="email" value={values.email} onChange={change('email')} placeholder="priya@college.edu" autoComplete="off" />}
        </Field>
        <Field label="Phone number" error={errors.phone}>
          {(p) => <input {...p} name="phone" type="tel" value={values.phone} onChange={change('phone')} placeholder="+91 98765 43210" autoComplete="off" />}
        </Field>
      </div>

      <div className="form-row">
        <Field label="Department" error={errors.department}>
          {(p) => (
            <select {...p} name="department" value={values.department} onChange={change('department')}>
              <option value="">Choose a department</option>
              {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
            </select>
          )}
        </Field>
        <Field label="Academic year" error={errors.year}>
          {(p) => (
            <select {...p} name="year" value={values.year} onChange={change('year')}>
              <option value="">Choose a year</option>
              {YEARS.map((y) => <option key={y}>{y}</option>)}
            </select>
          )}
        </Field>
      </div>

      <div className="form-row">
        <Field label="Blood group" error={errors.blood}>
          {(p) => (
            <select {...p} name="blood" value={values.blood} onChange={change('blood')}>
              <option value="">Choose a blood group</option>
              {BLOOD_GROUPS.map((b) => <option key={b}>{b}</option>)}
            </select>
          )}
        </Field>
        {editing && (
          <Field label="Status">
            {(p) => (
              <select {...p} name="status" value={values.status} onChange={change('status')}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            )}
          </Field>
        )}
      </div>

      <div className="form-actions">
        {onCancel && <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>}
        <button type="submit" className="btn btn-primary">
          {editing ? <Save size={18} /> : <UserPlus size={18} />}
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
