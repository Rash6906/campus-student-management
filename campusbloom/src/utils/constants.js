// Shared lists and settings used across the app.

export const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
  'Business Administration',
]

export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year']
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
export const STATUSES = ['Active', 'Pending', 'Inactive']

// Students below this attendance percentage are flagged.
export const ATTENDANCE_THRESHOLD = 75

// Everything is saved in the browser under these keys.
export const STORAGE_KEYS = {
  students: 'campusbloom:students:v1',
  attendance: 'campusbloom:attendance:v1',
  notifications: 'campusbloom:notifications:v1',
  settings: 'campusbloom:settings:v1',
  theme: 'campusbloom:theme',
  sidebar: 'campusbloom:sidebar-collapsed',
}
