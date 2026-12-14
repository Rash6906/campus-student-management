// Form validation for the student form. Returns an object of { field: message }.

export function validateStudent(values, students, editingId = null) {
  const errors = {}

  const name = values.name.trim()
  if (!name) errors.name = 'Enter the student’s full name.'
  else if (name.length < 3) errors.name = 'The name should be at least 3 characters.'
  else if (!/^\p{L}[\p{L}\s.'’-]*$/u.test(name)) errors.name = 'Use letters only, with no numbers or symbols.'

  const email = values.email.trim().toLowerCase()
  if (!email) errors.email = 'Enter an email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'That email doesn’t look right. Try name@college.edu.'
  else if (students.some((s) => s.id !== editingId && s.email.toLowerCase() === email)) {
    errors.email = 'A student with this email is already registered.'
  }

  const digits = values.phone.replace(/\D/g, '')
  if (!digits) errors.phone = 'Enter a phone number.'
  else if (digits.length < 10 || digits.length > 13) errors.phone = 'A phone number has 10 to 13 digits.'

  if (!values.department) errors.department = 'Choose a department.'
  if (!values.year) errors.year = 'Choose an academic year.'
  if (!values.blood) errors.blood = 'Choose a blood group.'

  return errors
}
