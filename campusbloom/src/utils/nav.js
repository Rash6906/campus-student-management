import { BarChart3, Bell, CalendarCheck, IdCard, LayoutDashboard, Settings, UserPlus, Users } from 'lucide-react'

export const NAV_ITEMS = [
  { path: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: 'students', label: 'Students', icon: Users },
  { path: 'registration', label: 'Registration', icon: UserPlus },
  { path: 'attendance', label: 'Attendance', icon: CalendarCheck },
  { path: 'id-cards', label: 'ID Cards', icon: IdCard },
  { path: 'analytics', label: 'Analytics', icon: BarChart3 },
  { path: 'notifications', label: 'Notifications', icon: Bell },
  { path: 'settings', label: 'Settings', icon: Settings },
]
