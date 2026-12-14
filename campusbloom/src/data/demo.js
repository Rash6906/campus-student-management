// Demonstration records, so the app is not empty the first time you open it.
// Every student here is flagged `demo: true`. You can remove them in Settings.
import { toISODate } from '../utils/dates'

function student(n, name, department, year, status, blood, rate) {
  const slug = name.toLowerCase().replace(/\s+/g, '.')
  return {
    student: {
      id: `CB2026${String(n).padStart(3, '0')}`,
      name,
      email: `${slug}@example.edu`,
      phone: `+91 98765 ${String(43200 + n * 7).slice(0, 5)}`,
      department,
      year,
      blood,
      status,
      joined: `2026-06-${String(8 + n).padStart(2, '0')}`,
      photo: null,
      demo: true,
    },
    rate,
  }
}

const ROWS = [
  student(1, 'Aarav Sharma', 'Computer Science', '3rd Year', 'Active', 'O+', 0.95),
  student(2, 'Diya Patel', 'Electronics', '2nd Year', 'Active', 'B+', 0.9),
  student(3, 'Ishaan Kumar', 'Mechanical', '4th Year', 'Active', 'A+', 0.6),
  student(4, 'Meera Nair', 'Computer Science', '1st Year', 'Pending', 'AB+', 0),
  student(5, 'Kabir Singh', 'Civil', '3rd Year', 'Active', 'O+', 0.85),
  student(6, 'Ananya Rao', 'Electronics', '2nd Year', 'Inactive', 'B+', 0),
  student(7, 'Rohan Das', 'Computer Science', '4th Year', 'Active', 'A+', 0.92),
  student(8, 'Sneha Iyer', 'Information Technology', '2nd Year', 'Active', 'A-', 0.97),
  student(9, 'Arjun Menon', 'Information Technology', '3rd Year', 'Active', 'O-', 0.55),
  student(10, 'Fatima Khan', 'Business Administration', '1st Year', 'Active', 'B-', 0.88),
  student(11, 'Vikram Reddy', 'Mechanical', '2nd Year', 'Active', 'AB-', 0.8),
  student(12, 'Lakshmi Narayanan', 'Civil', '1st Year', 'Pending', 'O+', 0),
]

export const DEMO_STUDENTS = ROWS.map((r) => r.student)

// A small repeatable "random" number between 0 and 1, so the demo history is the same every time.
function pseudoRandom(text) {
  let h = 2166136261
  for (const ch of text) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }
  // Extra mixing so similar texts (same student, neighbouring dates) give very different numbers.
  h ^= h >>> 16
  h = Math.imul(h, 2246822507)
  h ^= h >>> 13
  h = Math.imul(h, 3266489909)
  h ^= h >>> 16
  return (h >>> 0) / 4294967295
}

// Demo attendance for the last 10 weekdays (not including today, so you can mark today yourself).
export function buildDemoAttendance() {
  const records = {}
  const day = new Date()
  let collected = 0
  while (collected < 10) {
    day.setDate(day.getDate() - 1)
    if (day.getDay() === 0 || day.getDay() === 6) continue
    const date = toISODate(day)
    records[date] = {}
    for (const { student: s, rate } of ROWS) {
      if (s.status !== 'Active') continue
      records[date][s.id] = pseudoRandom(`${s.id}-${date}`) < rate ? 'Present' : 'Absent'
    }
    collected += 1
  }
  return records
}
