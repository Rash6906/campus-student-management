// Round avatar: shows the student's photo if there is one, otherwise their initials.
const TONES = ['tone-blue', 'tone-violet', 'tone-green', 'tone-lavender']

function initialsOf(name) {
  return name.trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()
}

// The same name always gets the same colour.
function toneFor(name) {
  let sum = 0
  for (const ch of name) sum += ch.charCodeAt(0)
  return TONES[sum % TONES.length]
}

export default function Avatar({ name, photo, size = 40 }) {
  const style = { width: size, height: size, fontSize: size * 0.38 }
  if (photo) return <img className="avatar" src={photo} alt="" style={style} />
  return (
    <span className={`avatar ${toneFor(name)}`} style={style} aria-hidden="true">
      {initialsOf(name)}
    </span>
  )
}
