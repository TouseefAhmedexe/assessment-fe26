import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, Trash2, UserPlus } from 'lucide-react'
import { useMemo, useState } from 'react'
import Avatar from '../components/Avatar'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Select from '../components/Select'
import { DEPARTMENTS, ROWS_PER_PAGE, STATUSES } from '../data/constants'
import { employees as initialEmployees } from '../data/employees'
import AddEmployeeModal from './AddEmployeeModal'

const ALL = 'All'

export default function Employees() {
  const [employees, setEmployees] = useState(initialEmployees)
  const [search, setSearch] = useState('')
  const [deptFilter, setDeptFilter] = useState(ALL)
  const [statusFilter, setStatusFilter] = useState(ALL)
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return employees.filter((emp) => {
      const matchesSearch =
        q === '' ||
        emp.name.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.id.toLowerCase().includes(q)
      const matchesDept = deptFilter === ALL || emp.department === deptFilter
      const matchesStatus = statusFilter === ALL || emp.status === statusFilter
      return matchesSearch && matchesDept && matchesStatus
    })
  }, [employees, search, deptFilter, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ROWS_PER_PAGE))

  const clampedPage = Math.min(page, totalPages)

  const pageRows = useMemo(() => {
    const start = (clampedPage - 1) * ROWS_PER_PAGE
    return filtered.slice(start, start + ROWS_PER_PAGE)
  }, [filtered, clampedPage])

  function handleSearch(e) {
    setSearch(e.target.value)
    setPage(1)
  }

  function handleDeptFilter(e) {
    setDeptFilter(e.target.value)
    setPage(1)
  }

  function handleStatusFilter(e) {
    setStatusFilter(e.target.value)
    setPage(1)
  }

  function handleDelete(id) {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
    setPage(1)
  }

  function handleAdd(newEmployee) {
    setEmployees((prev) => [newEmployee, ...prev])
    setModalOpen(false)
  }

  const startRow = filtered.length === 0 ? 0 : (clampedPage - 1) * ROWS_PER_PAGE + 1
  const endRow = Math.min(clampedPage * ROWS_PER_PAGE, filtered.length)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">Employees</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
            {employees.length} total employees
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <UserPlus size={16} aria-hidden="true" />
          Add Employee
        </Button>
      </div>

      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)]">
        <div className="flex flex-wrap gap-3 p-4 border-b border-[var(--border-color)]">
          <div className="relative flex-1" style={{ minWidth: '180px' }}>
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              id="employee-search"
              type="search"
              value={search}
              onChange={handleSearch}
              placeholder="Search by name, email or ID…"
              aria-label="Search employees"
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal size={15} className="text-[var(--text-muted)]" aria-hidden="true" />
            <Select
              id="dept-filter"
              value={deptFilter}
              onChange={handleDeptFilter}
              options={[ALL, ...DEPARTMENTS]}
              aria-label="Filter by department"
              className="w-44"
            />
            <Select
              id="status-filter"
              value={statusFilter}
              onChange={handleStatusFilter}
              options={[ALL, ...STATUSES]}
              aria-label="Filter by status"
              className="w-36"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-surface-alt)]">
                <th className="text-left px-4 py-3 font-medium text-[var(--text-secondary)]">Employee</th>
                <th className="text-left px-4 py-3 font-medium text-[var(--text-secondary)] hidden md:table-cell">Department</th>
                <th className="text-left px-4 py-3 font-medium text-[var(--text-secondary)] hidden lg:table-cell">Role</th>
                <th className="text-left px-4 py-3 font-medium text-[var(--text-secondary)]">Status</th>
                <th className="text-left px-4 py-3 font-medium text-[var(--text-secondary)] hidden xl:table-cell">Joined</th>
                <th className="text-left px-4 py-3 font-medium text-[var(--text-secondary)] hidden lg:table-cell">Salary</th>
                <th className="text-right px-4 py-3 font-medium text-[var(--text-secondary)]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-[var(--text-muted)]">
                    No employees match your filters.
                  </td>
                </tr>
              ) : (
                pageRows.map((emp) => (
                  <tr
                    key={emp.id}
                    className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-surface-alt)] transition-colors"
                  >
                    <td className="px-4 py-3" style={{ maxWidth: '220px' }}>
                      <div className="flex items-center gap-3" style={{ minWidth: 0 }}>
                        <Avatar name={emp.name} size="sm" />
                        <div style={{ minWidth: 0, overflow: 'hidden' }}>
                          <p className="font-medium text-[var(--text-primary)]" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{emp.name}</p>
                          <p className="text-xs text-[var(--text-muted)]" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{emp.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)] hidden md:table-cell">{emp.department}</td>
                    <td className="px-4 py-3 text-[var(--text-secondary)] hidden lg:table-cell">{emp.role}</td>
                    <td className="px-4 py-3">
                      <Badge status={emp.status} />
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)] hidden xl:table-cell">{emp.joinedAt}</td>
                    <td className="px-4 py-3 text-[var(--text-secondary)] hidden lg:table-cell">
                      ${emp.salary.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(emp.id)}
                        aria-label={`Delete ${emp.name}`}
                        className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-[var(--border-color)]">
          <p className="text-sm text-[var(--text-secondary)]">
            {filtered.length === 0
              ? 'No results'
              : `Showing ${startRow}–${endRow} of ${filtered.length}`}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={clampedPage === 1}
              aria-label="Previous page"
              className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-label={`Page ${n}`}
                aria-current={n === clampedPage ? 'page' : undefined}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                  n === clampedPage
                    ? 'bg-blue-600 text-white'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)]'
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={clampedPage === totalPages}
              aria-label="Next page"
              className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {modalOpen && (
        <AddEmployeeModal
          onAdd={handleAdd}
          onClose={() => setModalOpen(false)}
          existingEmails={employees.map((e) => e.email)}
        />
      )}
    </div>
  )
}
