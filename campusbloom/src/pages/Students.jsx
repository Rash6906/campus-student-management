import { useMemo, useState } from 'react'
import { Download, FilterX, Plus, Search, Users } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { DEPARTMENTS, STATUSES } from '../utils/constants'
import { downloadCsv } from '../utils/csv'
import { toISODate } from '../utils/dates'
import { ratesByStudent } from '../utils/stats'
import EmptyState from '../components/EmptyState'
import PageHeader from '../components/PageHeader'
import StudentTable from '../components/StudentTable'
import { useStudentDialogs } from '../components/StudentDialogs'

export default function Students() {
  const { students, attendance, navigate, updateStudent, toast } = useApp()
  const dialogs = useStudentDialogs()
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('')
  const [status, setStatus] = useState('')

  const rates = useMemo(() => ratesByStudent(attendance, students), [attendance, students])

  const results = useMemo(() => {
    const text = query.trim().toLowerCase()
    return students.filter((s) =>
      (!text || [s.name, s.id, s.email].some((field) => field.toLowerCase().includes(text))) &&
      (!department || s.department === department) &&
      (!status || s.status === status),
    )
  }, [students, query, department, status])

  const filtering = Boolean(query || department || status)
  const clearFilters = () => { setQuery(''); setDepartment(''); setStatus('') }

  const exportCsv = () => {
    downloadCsv(`campusbloom-students-${toISODate()}.csv`, [
      ['Student ID', 'Name', 'Email', 'Phone', 'Department', 'Academic year', 'Blood group', 'Status', 'Attendance %', 'Registered on'],
      ...results.map((s) => [s.id, s.name, s.email, s.phone, s.department, s.year, s.blood, s.status, rates[s.id] ?? '', s.joined]),
    ])
    toast(`Downloaded ${results.length} student${results.length === 1 ? '' : 's'} as a CSV file.`)
  }

  return (
    <div className="page">
      <PageHeader title="Students" description="Search, filter and manage every student in one place.">
        <button type="button" className="btn btn-secondary" onClick={exportCsv} disabled={!results.length}><Download size={18} /> Export CSV</button>
        <button type="button" className="btn btn-primary" onClick={dialogs.add}><Plus size={18} /> Add student</button>
      </PageHeader>

      <section className="panel">
        <div className="filters">
          <div className="search-box">
            <Search size={19} />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, ID or email" aria-label="Search students" />
          </div>
          <select value={department} onChange={(e) => setDepartment(e.target.value)} aria-label="Filter by department">
            <option value="">All departments</option>
            {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
            <option value="">All statuses</option>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          {filtering && <button type="button" className="btn btn-secondary" onClick={clearFilters}><FilterX size={18} /> Clear</button>}
        </div>

        <p className="result-count" aria-live="polite">Showing {results.length} of {students.length} student{students.length === 1 ? '' : 's'}</p>

        {results.length ? (
          <StudentTable
            students={results}
            rates={rates}
            onView={dialogs.view}
            onEdit={dialogs.edit}
            onDelete={dialogs.remove}
            onApprove={(id) => { updateStudent(id, { status: 'Active' }); toast('Registration approved.') }}
          />
        ) : students.length === 0 ? (
          <EmptyState icon={Users} title="No students yet" text="Your directory is empty. Register your first student to see them here.">
            <button type="button" className="btn btn-primary" onClick={() => navigate('registration')}>Register a student</button>
          </EmptyState>
        ) : (
          <EmptyState icon={Search} title="No one matches that search" text="Check the spelling or try removing a filter.">
            <button type="button" className="btn btn-secondary" onClick={clearFilters}>Clear filters</button>
          </EmptyState>
        )}
      </section>

      {dialogs.element}
    </div>
  )
}
