import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { encodeCode39 } from '../utils/code39'
import Avatar from './Avatar'
import { LogoMark } from './Logo'

// A real, scannable Code 39 barcode of the student ID.
function Barcode({ value }) {
  const { bars, width } = encodeCode39(value)
  const quiet = 10
  return (
    <svg className="id-barcode" viewBox={`0 0 ${width + quiet * 2} 40`} preserveAspectRatio="none" role="img" aria-label={`Barcode for ${value}`}>
      <rect width={width + quiet * 2} height="40" fill="#fff" />
      {bars.map((bar) => <rect key={bar.x} x={bar.x + quiet} width={bar.width} height="40" fill="#172544" />)}
    </svg>
  )
}

// The card tilts towards the mouse (a gentle 3D effect). It stays flat if reduced motion is on.
export default function IDCard({ student }) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), { stiffness: 180, damping: 18 })
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 180, damping: 18 })

  const onMove = (event) => {
    if (reduce) return
    const box = event.currentTarget.getBoundingClientRect()
    px.set((event.clientX - box.left) / box.width - 0.5)
    py.set((event.clientY - box.top) / box.height - 0.5)
  }
  const onLeave = () => { px.set(0); py.set(0) }

  return (
    <div className="id-scene print-area" onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.article
        className="id-card"
        style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        aria-label={`Student ID card for ${student.name}`}
      >
        <header className="id-top">
          <LogoMark size={34} />
          <div>
            <strong>CampusBloom</strong>
            <span>Student identity card</span>
          </div>
        </header>

        <div className="id-main">
          <div className="id-photo">
            {student.photo ? <img src={student.photo} alt={`Photo of ${student.name}`} /> : <Avatar name={student.name} size={96} />}
          </div>
          <div className="id-info">
            <h3>{student.name}</h3>
            <p className="id-dept">{student.department}</p>
            <dl>
              <div><dt>Student ID</dt><dd>{student.id}</dd></div>
              <div><dt>Academic year</dt><dd>{student.year}</dd></div>
              <div><dt>Blood group</dt><dd>{student.blood}</dd></div>
            </dl>
          </div>
        </div>

        <footer className="id-bottom">
          <div className="id-email"><span>Email</span>{student.email}</div>
          <Barcode value={student.id} />
        </footer>
      </motion.article>
    </div>
  )
}
