import { useState } from 'react'
import { CheckCircle2, IdCard, Pencil, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { ATTENDANCE_THRESHOLD } from '../utils/constants'
import { formatLongDate } from '../utils/dates'
import { ratesByStudent } from '../utils/stats'
import Avatar from './Avatar'
import ConfirmDialog from './ConfirmDialog'
import Modal from './Modal'
import StatusBadge from './StatusBadge'
import StudentForm from './StudentForm'

// One hook that gives any page the "view profile / add / edit / delete" dialogs.
// Usage:  const dialogs = useStudentDialogs()   ...   dialogs.view(id)   ...   {dialogs.element}
export function useStudentDialogs() {
  const [dialog, setDialog] = useState(null) // { type: 'view' | 'add' | 'edit' | 'delete', id? }
  const close = () => setDialog(null)

  return {
    view: (id) => setDialog({ type: 'view', id }),
    add: () => setDialog({ type: 'add' }),
    edit: (id) => setDialog({ type: 'edit', id }),
    remove: (id) => setDialog({ type: 'delete', id }),
    element: <StudentDialogs dialog={dialog} setDialog={setDialog} onClose={close} />,
  }
}

function StudentDialogs({ dialog, setDialog, onClose }) {
  const { students, attendance, addStudent, updateStudent, deleteStudent, toast, navigate } = useApp()
  const student = dialog?.id ? students.find((s) => s.id === dialog.id) : null
  const type = dialog?.type

  const rate = student ? ratesByStudent(attendance, students)[student.id] : null

  return (
    <>
      <Modal open={type === 'add'} onClose={onClose} title="Register a student" description="Fill in the details and we’ll create their profile and ID.">
        {type === 'add' && (
          <StudentForm
            submitLabel="Register student"
            onCancel={onClose}
            onSubmit={(values) => {
              const created = addStudent(values)
              toast(`${created.name} is registered. Their ID is ${created.id}.`)
              onClose()
            }}
          />
        )}
      </Modal>

      <Modal open={type === 'edit' && Boolean(student)} onClose={onClose} title="Edit student details" description="Update any detail, then save your changes.">
        {type === 'edit' && student && (
          <StudentForm
            student={student}
            submitLabel="Save changes"
            onCancel={onClose}
            onSubmit={(values) => {
              updateStudent(student.id, { ...values, name: values.name.trim(), email: values.email.trim().toLowerCase(), phone: values.phone.trim() })
              toast(`Saved changes for ${values.name.trim()}.`)
              onClose()
            }}
          />
        )}
      </Modal>

      <Modal open={type === 'view' && Boolean(student)} onClose={onClose} title="Student profile" width={600}>
        {type === 'view' && student && (
          <div className="profile">
            <div className="profile-top">
              <Avatar name={student.name} photo={student.photo} size={72} />
              <div>
                <h3>{student.name}</h3>
                <code className="id-code">{student.id}</code>
                <div className="profile-status"><StatusBadge status={student.status} /></div>
              </div>
            </div>
            <dl className="details">
              <div><dt>Email</dt><dd>{student.email}</dd></div>
              <div><dt>Phone</dt><dd>{student.phone}</dd></div>
              <div><dt>Department</dt><dd>{student.department}</dd></div>
              <div><dt>Academic year</dt><dd>{student.year}</dd></div>
              <div><dt>Blood group</dt><dd>{student.blood}</dd></div>
              <div><dt>Registered on</dt><dd>{formatLongDate(student.joined)}</dd></div>
              <div>
                <dt>Attendance</dt>
                <dd className={rate != null && rate < ATTENDANCE_THRESHOLD ? 'text-danger' : ''}>
                  {rate == null ? 'No records yet' : `${rate}%`}
                </dd>
              </div>
            </dl>
            <div className="profile-actions">
              {student.status === 'Pending' && (
                <button type="button" className="btn btn-success" onClick={() => { updateStudent(student.id, { status: 'Active' }); toast(`${student.name} is now active.`) }}>
                  <CheckCircle2 size={18} /> Approve registration
                </button>
              )}
              <button type="button" className="btn btn-secondary" onClick={() => { onClose(); navigate('id-cards', { student: student.id }) }}><IdCard size={18} /> ID card</button>
              <button type="button" className="btn btn-secondary" onClick={() => setDialog({ type: 'edit', id: student.id })}><Pencil size={18} /> Edit</button>
              <button type="button" className="btn btn-ghost-danger" onClick={() => setDialog({ type: 'delete', id: student.id })}><Trash2 size={18} /> Delete</button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={type === 'delete' && Boolean(student)}
        title="Delete this student?"
        message={student ? `${student.name} (${student.id}) and their saved attendance will be removed from this browser. This can’t be undone.` : ''}
        confirmLabel="Yes, delete"
        onCancel={onClose}
        onConfirm={() => {
          deleteStudent(student.id)
          toast(`${student.name} was deleted.`)
          onClose()
        }}
      />
    </>
  )
}
