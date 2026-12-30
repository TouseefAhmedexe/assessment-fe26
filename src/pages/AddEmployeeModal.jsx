import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button'
import Input from '../components/Input'
import Select from '../components/Select'
import { DEPARTMENTS, ROLES, STATUSES } from '../data/constants'

const EMPTY_FORM = {
  name: '',
  email: '',
  department: '',
  role: '',
  status: '',
  salary: '',
  joinedAt: '',
}

function validate(fields, existingEmails) {
  const errors = {}

  if (!fields.name.trim()) {
    errors.name = 'Name is required.'
  } else if (fields.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!fields.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = 'Enter a valid email address.'
  } else if (existingEmails.includes(fields.email.trim().toLowerCase())) {
    errors.email = 'An employee with this email already exists.'
  }

  if (!fields.department) {
    errors.department = 'Select a department.'
  }

  if (!fields.role) {
    errors.role = 'Select a role.'
  }

  if (!fields.status) {
    errors.status = 'Select a status.'
  }

  const salary = Number(fields.salary)
  if (!fields.salary) {
    errors.salary = 'Salary is required.'
  } else if (!Number.isFinite(salary) || salary <= 0) {
    errors.salary = 'Enter a positive salary amount.'
  }

  if (!fields.joinedAt) {
    errors.joinedAt = 'Join date is required.'
  }

  return errors
}

function generateId(name) {
  const initials = name
    .trim()
    .split(' ')
    .map((w) => w[0] ?? '')
    .join('')
    .toUpperCase()
    .slice(0, 3)
  return `EMP-${initials}-${Date.now().toString(36).toUpperCase()}`
}

export default function AddEmployeeModal({ onAdd, onClose, existingEmails }) {
  const [fields, setFields] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const overlayRef = useRef(null)
  const firstInputRef = useRef(null)

  useEffect(() => {
    firstInputRef.current?.focus()

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  function handleChange(field) {
    return (e) => {
      setFields((prev) => ({ ...prev, [field]: e.target.value }))
      if (errors[field]) {
        setErrors((prev) => {
          const next = { ...prev }
          delete next[field]
          return next
        })
      }
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate(fields, existingEmails)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const newEmployee = {
      id: generateId(fields.name),
      name: fields.name.trim(),
      email: fields.email.trim().toLowerCase(),
      department: fields.department,
      role: fields.role,
      status: fields.status,
      salary: Number(fields.salary),
      joinedAt: fields.joinedAt,
    }

    onAdd(newEmployee)
  }

  function handleOverlayClick(e) {
    if (e.target === overlayRef.current) onClose()
  }

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-color)] shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-color)]">
          <h2
            id="modal-title"
            className="text-base font-semibold text-[var(--text-primary)]"
          >
            Add New Employee
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)] transition-colors"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="px-6 py-5 flex flex-col gap-4 max-h-[70vh] overflow-y-auto">
            <Input
              id="emp-name"
              label="Full Name"
              value={fields.name}
              onChange={handleChange('name')}
              placeholder="e.g. Sara Khan"
              required
              error={errors.name}
              ref={firstInputRef}
            />
            <Input
              id="emp-email"
              label="Email"
              type="email"
              value={fields.email}
              onChange={handleChange('email')}
              placeholder="e.g. sara.khan@company.com"
              required
              error={errors.email}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                id="emp-department"
                label="Department"
                value={fields.department}
                onChange={handleChange('department')}
                options={DEPARTMENTS}
                placeholder="Select department"
                required
                error={errors.department}
              />
              <Select
                id="emp-role"
                label="Role"
                value={fields.role}
                onChange={handleChange('role')}
                options={ROLES}
                placeholder="Select role"
                required
                error={errors.role}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                id="emp-status"
                label="Status"
                value={fields.status}
                onChange={handleChange('status')}
                options={STATUSES}
                placeholder="Select status"
                required
                error={errors.status}
              />
              <Input
                id="emp-salary"
                label="Salary (USD)"
                type="number"
                value={fields.salary}
                onChange={handleChange('salary')}
                placeholder="e.g. 60000"
                required
                error={errors.salary}
              />
            </div>
            <Input
              id="emp-joined"
              label="Join Date"
              type="date"
              value={fields.joinedAt}
              onChange={handleChange('joinedAt')}
              required
              error={errors.joinedAt}
            />
          </div>

          <div className="flex justify-end gap-3 px-6 py-4 border-t border-[var(--border-color)]">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Add Employee
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
