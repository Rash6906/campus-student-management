import { CheckCircle2, Eye, Pencil, Trash2 } from 'lucide-react'
import { ATTENDANCE_THRESHOLD } from '../utils/constants'
import Avatar from './Avatar'
import StatusBadge from './StatusBadge'

// On phones this table turns into a stack of cards (see components.css).
// Each cell has a data-label so the card can show what the value means.
export default function StudentTable({ students, rates = {}, onView, onEdit, onDelete, onApprove }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Student ID</th>
            <th>Department</th>
            <th>Year</th>
            <th>Attendance</th>
            <th>Status</th>
            <th><span className="visually-hidden">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => {
            const rate = rates[s.id]
            return (
              <tr key={s.id}>
                <td className="cell-student">
                  <Avatar name={s.name} photo={s.photo} />
                  <div>
                    <button type="button" className="name-button" onClick={() => onView?.(s.id)}>{s.name}</button>
                    <span className="cell-sub">{s.email}</span>
                  </div>
                </td>
                <td data-label="Student ID"><code className="id-code">{s.id}</code></td>
                <td data-label="Department">{s.department}</td>
                <td data-label="Year">{s.year}</td>
                <td data-label="Attendance">
                  {rate == null ? (
                    <span className="muted">No records yet</span>
                  ) : (
                    <div className="meter" title={`${rate}% attendance`}>
                      <div className="meter-track"><i className={rate < ATTENDANCE_THRESHOLD ? 'low' : ''} style={{ width: `${rate}%` }} /></div>
                      <b>{rate}%</b>
                    </div>
                  )}
                </td>
                <td data-label="Status"><StatusBadge status={s.status} /></td>
                <td className="cell-actions">
                  {onApprove && s.status === 'Pending' && (
                    <button type="button" className="icon-button" title="Approve registration" aria-label={`Approve ${s.name}`} onClick={() => onApprove(s.id)}><CheckCircle2 size={18} /></button>
                  )}
                  {onView && <button type="button" className="icon-button" title="View profile" aria-label={`View ${s.name}`} onClick={() => onView(s.id)}><Eye size={18} /></button>}
                  {onEdit && <button type="button" className="icon-button" title="Edit" aria-label={`Edit ${s.name}`} onClick={() => onEdit(s.id)}><Pencil size={18} /></button>}
                  {onDelete && <button type="button" className="icon-button danger" title="Delete" aria-label={`Delete ${s.name}`} onClick={() => onDelete(s.id)}><Trash2 size={18} /></button>}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
