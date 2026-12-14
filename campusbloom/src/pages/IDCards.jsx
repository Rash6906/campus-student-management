import { useRef, useState } from 'react'
import { Camera, IdCard, Printer, Trash2, UserPlus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { resizePhoto } from '../utils/image'
import EmptyState from '../components/EmptyState'
import IDCardView from '../components/IDCard'
import PageHeader from '../components/PageHeader'

export default function IDCards() {
  const { students, route, navigate, updateStudent, toast } = useApp()
  const fileInput = useRef(null)
  const [chosenId, setChosenId] = useState(route.params.student || '')

  // If the chosen student no longer exists, fall back to the first student.
  const student = students.find((s) => s.id === chosenId) || students[0]

  const choose = (id) => {
    setChosenId(id)
    navigate('id-cards', { student: id })
  }

  const addPhoto = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || !student) return
    try {
      const photo = await resizePhoto(file)
      updateStudent(student.id, { photo })
      toast(`Photo added for ${student.name}.`)
    } catch (error) {
      toast(error.message, 'error')
    }
  }

  const removePhoto = () => {
    updateStudent(student.id, { photo: null })
    toast('Photo removed.')
  }

  if (!student) {
    return (
      <div className="page">
        <PageHeader title="ID cards" description="Preview, print or save a student’s ID card." />
        <section className="panel">
          <EmptyState icon={IdCard} title="No students yet" text="Register a student and their ID card will be ready here.">
            <button type="button" className="btn btn-primary" onClick={() => navigate('registration')}><UserPlus size={18} /> Register a student</button>
          </EmptyState>
        </section>
      </div>
    )
  }

  return (
    <div className="page">
      <PageHeader title="ID cards" description="Preview a student’s card, then print it or save it as a PDF." />

      <div className="id-layout">
        <section className="panel no-print">
          <h2>Choose a student</h2>
          <label className="stacked-label" htmlFor="id-student">Student</label>
          <select id="id-student" value={student.id} onChange={(e) => choose(e.target.value)}>
            {students.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.id})</option>)}
          </select>

          <h3 className="subhead">Photo</h3>
          <p className="muted">Add a passport-style photo. It is resized and kept in this browser only.</p>
          <input ref={fileInput} type="file" accept="image/*" className="visually-hidden" onChange={addPhoto} aria-label="Choose a photo" />
          <div className="button-row">
            <button type="button" className="btn btn-secondary" onClick={() => fileInput.current?.click()}><Camera size={18} /> {student.photo ? 'Change photo' : 'Add photo'}</button>
            {student.photo && <button type="button" className="btn btn-ghost-danger" onClick={removePhoto}><Trash2 size={18} /> Remove</button>}
          </div>

          <h3 className="subhead">Print or save</h3>
          <button type="button" className="btn btn-primary btn-wide" onClick={() => window.print()}><Printer size={18} /> Print or save as PDF</button>
          <p className="muted">In the print window, choose <strong>Save as PDF</strong> as the destination to keep a digital copy.</p>
        </section>

        <section className="id-stage" aria-label="ID card preview">
          <IDCardView student={student} />
          <p className="muted no-print">Move your mouse over the card to tilt it.</p>
        </section>
      </div>
    </div>
  )
}
