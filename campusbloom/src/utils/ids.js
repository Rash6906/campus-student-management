// Student ID format: CB + year + 3-digit number, e.g. CB2026014.

export function generateStudentId(students, year = new Date().getFullYear()) {
  const prefix = `CB${year}`
  const taken = new Set(students.map((s) => s.id))

  const highest = students
    .filter((s) => s.id.startsWith(prefix))
    .reduce((max, s) => Math.max(max, Number(s.id.slice(prefix.length)) || 0), 0)

  let next = highest + 1
  let id = `${prefix}${String(next).padStart(3, '0')}`
  while (taken.has(id)) {
    next += 1
    id = `${prefix}${String(next).padStart(3, '0')}`
  }
  return id
}
