import { useId } from 'react'

// A label + input/select + error message, wired together for screen readers.
// Pass a function as `children` to receive the props the input needs.
export default function Field({ label, error, hint, children }) {
  const id = useId()
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  const inputProps = { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy }
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children(inputProps)}
      {error ? <p className="field-error" id={`${id}-error`} role="alert">{error}</p>
        : hint ? <p className="field-hint" id={`${id}-hint`}>{hint}</p> : null}
    </div>
  )
}
