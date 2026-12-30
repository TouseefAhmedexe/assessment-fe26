export const DEPARTMENTS = [
  'Engineering',
  'Marketing',
  'Sales',
  'Design',
  'Finance',
  'Human Resources',
  'Operations',
]

export const ROLES = ['Admin', 'Manager', 'Employee', 'Intern']

export const STATUSES = ['Active', 'Inactive', 'On Leave']

export const STATUS_STYLES = {
  Active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Inactive: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'On Leave': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
}

export const ROWS_PER_PAGE = 8

export const NAV_LINKS = [
  { label: 'Dashboard', path: '/', icon: 'LayoutDashboard' },
  { label: 'Employees', path: '/employees', icon: 'Users' },
  { label: 'Departments', path: '/departments', icon: 'Building2' },
  { label: 'Settings', path: '/settings', icon: 'Settings' },
]
