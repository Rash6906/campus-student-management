// Everything on the dashboard and analytics pages is calculated from the saved records here.
import { ATTENDANCE_THRESHOLD } from './constants'
import { formatShortDate } from './dates'

// attendance looks like: { '2026-06-12': { CB2026001: 'Present', CB2026002: 'Absent' } }

export function percent(part, whole) {
  return whole === 0 ? null : Math.round((part / whole) * 100)
}

// { studentId: { present, total } } across every saved day
export function tallyByStudent(attendance, students) {
  const known = new Set(students.map((s) => s.id))
  const tally = {}
  for (const day of Object.values(attendance)) {
    for (const [id, mark] of Object.entries(day)) {
      if (!known.has(id)) continue
      tally[id] ??= { present: 0, total: 0 }
      tally[id].total += 1
      if (mark === 'Present') tally[id].present += 1
    }
  }
  return tally
}

// { studentId: percentage } (students with no records are left out)
export function ratesByStudent(attendance, students) {
  const rates = {}
  for (const [id, t] of Object.entries(tallyByStudent(attendance, students))) {
    rates[id] = percent(t.present, t.total)
  }
  return rates
}

export function overallRate(attendance, students) {
  let present = 0
  let total = 0
  for (const t of Object.values(tallyByStudent(attendance, students))) {
    present += t.present
    total += t.total
  }
  return percent(present, total)
}

export function summariseDay(marks = {}, students) {
  let present = 0
  let absent = 0
  for (const s of students) {
    if (marks[s.id] === 'Present') present += 1
    else if (marks[s.id] === 'Absent') absent += 1
  }
  return {
    present,
    absent,
    unmarked: students.length - present - absent,
    rate: percent(present, present + absent),
  }
}

// The most recent saved days (oldest first), used for the weekly charts.
export function recentDays(attendance, students, count = 7) {
  return Object.keys(attendance)
    .sort()
    .map((date) => ({ date, ...summariseDay(attendance[date], students) }))
    .filter((day) => day.present + day.absent > 0)
    .slice(-count)
    .map((day) => ({ ...day, label: formatShortDate(day.date).replace(',', '') }))
}

export function belowThreshold(students, rates) {
  return students.filter((s) => rates[s.id] != null && rates[s.id] < ATTENDANCE_THRESHOLD)
}

export function countBy(students, key) {
  const counts = {}
  for (const s of students) counts[s[key]] = (counts[s[key]] || 0) + 1
  return counts
}
