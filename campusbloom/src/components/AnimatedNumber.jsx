import { useEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

// Counts up to a number. With "reduce motion" turned on in the system, it just shows the number.
export default function AnimatedNumber({ value, suffix = '' }) {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce || value == null ? value : 0)
  const latest = useRef(shown)

  useEffect(() => {
    if (value == null || reduce) {
      setShown(value)
      return undefined
    }
    const controls = animate(latest.current ?? 0, value, {
      duration: 0.9,
      ease: 'easeOut',
      onUpdate: (v) => {
        latest.current = v
        setShown(v)
      },
    })
    return () => controls.stop()
  }, [value, reduce])

  if (value == null) return <span>—</span>
  return <span>{Math.round(shown)}{suffix}</span>
}
