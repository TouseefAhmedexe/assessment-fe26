import { DEPARTMENTS, ROLES, STATUSES } from './constants'

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateId(index) {
  return `EMP-${String(index + 1).padStart(3, '0')}`
}

const firstNames = [
  'Ali', 'Sara', 'Omar', 'Fatima', 'Ahmed', 'Zara', 'Hassan', 'Aisha',
  'Tariq', 'Nadia', 'Bilal', 'Hina', 'Faisal', 'Sana', 'Usman', 'Maryam',
  'Kamran', 'Rabia', 'Danish', 'Sobia',
]

const lastNames = [
  'Khan', 'Ahmed', 'Ali', 'Shah', 'Malik', 'Hussain', 'Qureshi', 'Chaudhry',
  'Siddiqui', 'Mirza', 'Baig', 'Ansari', 'Sheikh', 'Akhtar', 'Rehman',
]

const joinYears = [2019, 2020, 2021, 2022, 2023, 2024]

function generateEmployee(index) {
  const first = pick(firstNames)
  const last = pick(lastNames)
  const name = `${first} ${last}`
  const email = `${first.toLowerCase()}.${last.toLowerCase()}${index}@company.com`
  const department = pick(DEPARTMENTS)
  const role = pick(ROLES)
  const status = pick(STATUSES)
  const year = pick(joinYears)
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')
  const joinedAt = `${year}-${month}-${day}`
  const salary = Math.floor(Math.random() * 80000 + 40000)

  return {
    id: generateId(index),
    name,
    email,
    department,
    role,
    status,
    joinedAt,
    salary,
  }
}

export const employees = Array.from({ length: 40 }, (_, i) => generateEmployee(i))
