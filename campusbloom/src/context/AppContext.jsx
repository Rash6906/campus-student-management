import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useRoute } from '../hooks/useRoute'
import { DEMO_STUDENTS, buildDemoAttendance } from '../data/demo'
import { STORAGE_KEYS } from '../utils/constants'
import { downloadFile } from '../utils/csv'
import { formatShortDate, toISODate } from '../utils/dates'
import { generateStudentId } from '../utils/ids'

const AppContext = createContext(null)

export function useApp() {
  const value = useContext(AppContext)
  if (!value) throw new Error('useApp must be used inside <AppProvider>')
  return value
}

const WELCOME = [
  {
    id: 'welcome',
    type: 'info',
    title: 'Welcome to CampusBloom',
    body: 'Your workspace is ready. The records you see first are demonstration data, so feel free to explore.',
    time: new Date().toISOString(),
    read: false,
  },
]

export function AppProvider({ children }) {
  const route = useRoute()

  // ---- toasts (the little messages at the bottom of the screen) ----
  const [toasts, setToasts] = useState([])
  const dismissToast = useCallback((id) => setToasts((all) => all.filter((t) => t.id !== id)), [])
  const toast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`
    setToasts((all) => [...all.slice(-2), { id, message, type }])
    setTimeout(() => dismissToast(id), 4500)
  }, [dismissToast])

  const onStorageError = useCallback(
    () => toast('Your browser could not save the latest change. Its storage may be full.', 'error'),
    [toast],
  )

  // ---- saved data ----
  const [students, setStudents] = useLocalStorage(STORAGE_KEYS.students, () => DEMO_STUDENTS, onStorageError)
  const [attendance, setAttendance] = useLocalStorage(STORAGE_KEYS.attendance, buildDemoAttendance, onStorageError)
  const [notifications, setNotifications] = useLocalStorage(STORAGE_KEYS.notifications, WELCOME, onStorageError)
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.settings, { adminName: 'Admin' }, onStorageError)
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage(STORAGE_KEYS.sidebar, false)

  // ---- theme: 'light', 'dark' or 'system' ----
  const [themePref, setThemePref] = useLocalStorage(STORAGE_KEYS.theme, 'system')
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => setSystemDark(e.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const theme = themePref === 'system' ? (systemDark ? 'dark' : 'light') : themePref

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0A1226' : '#F4F8FF')
  }, [theme])

  const toggleTheme = useCallback(() => setThemePref(theme === 'dark' ? 'light' : 'dark'), [theme, setThemePref])

  // ---- notifications ----
  const notify = useCallback((title, body, type = 'info') => {
    const entry = { id: `${Date.now()}-${Math.random()}`, type, title, body, time: new Date().toISOString(), read: false }
    setNotifications((all) => [entry, ...all].slice(0, 50))
  }, [setNotifications])

  const markNotificationRead = (id) => setNotifications((all) => all.map((n) => (n.id === id ? { ...n, read: true } : n)))
  const markAllNotificationsRead = () => setNotifications((all) => all.map((n) => ({ ...n, read: true })))
  const clearNotifications = () => setNotifications([])

  // ---- students ----
  const addStudent = useCallback((values) => {
    const student = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      id: generateStudentId(students),
      status: 'Pending',
      joined: toISODate(),
      photo: null,
    }
    setStudents((all) => [student, ...all])
    notify('New registration', `${student.name} was registered with ID ${student.id}.`, 'success')
    return student
  }, [students, setStudents, notify])

  const updateStudent = useCallback((id, changes) => {
    setStudents((all) => all.map((s) => (s.id === id ? { ...s, ...changes } : s)))
  }, [setStudents])

  const deleteStudent = useCallback((id) => {
    const target = students.find((s) => s.id === id)
    setStudents((all) => all.filter((s) => s.id !== id))
    // Also remove this student from saved attendance so no orphan records stay behind.
    setAttendance((all) => {
      const next = {}
      for (const [date, marks] of Object.entries(all)) {
        const { [id]: _removed, ...rest } = marks
        if (Object.keys(rest).length) next[date] = rest
      }
      return next
    })
    if (target) notify('Student removed', `${target.name} (${target.id}) was deleted from the directory.`, 'warning')
  }, [students, setStudents, setAttendance, notify])

  // ---- attendance ----
  const saveAttendance = useCallback((date, marks) => {
    setAttendance((all) => {
      const next = { ...all }
      if (Object.keys(marks).length) next[date] = marks
      else delete next[date]
      return next
    })
    const present = Object.values(marks).filter((m) => m === 'Present').length
    notify('Attendance saved', `${formatShortDate(date)}: ${present} present, ${Object.keys(marks).length - present} absent.`, 'success')
  }, [setAttendance, notify])

  // ---- data tools (Settings page) ----
  const resetToDemo = () => {
    setStudents(DEMO_STUDENTS)
    setAttendance(buildDemoAttendance())
    toast('Demonstration data restored.')
  }

  const clearAllData = () => {
    setStudents([])
    setAttendance({})
    setNotifications([])
    toast('All students and attendance records were deleted.')
  }

  const downloadBackup = () => {
    const backup = { app: 'CampusBloom', exportedAt: new Date().toISOString(), students, attendance }
    downloadFile(`campusbloom-backup-${toISODate()}.json`, JSON.stringify(backup, null, 2), 'application/json')
    toast('Backup downloaded.')
  }

  const value = useMemo(() => ({
    route, navigate: route.navigate,
    students, attendance, notifications, settings, setSettings,
    theme, themePref, setThemePref, toggleTheme,
    sidebarCollapsed, setSidebarCollapsed,
    toasts, toast, dismissToast,
    addStudent, updateStudent, deleteStudent, saveAttendance,
    notify, markNotificationRead, markAllNotificationsRead, clearNotifications,
    resetToDemo, clearAllData, downloadBackup,
    unreadCount: notifications.filter((n) => !n.read).length,
    hasDemoData: students.some((s) => s.demo),
    adminName: settings.adminName?.trim() || 'Admin',
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [route, students, attendance, notifications, settings, theme, themePref, sidebarCollapsed, toasts, addStudent, updateStudent, deleteStudent, saveAttendance, notify])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
