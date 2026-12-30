import { Users } from 'lucide-react'
import { useMemo } from 'react'
import { DEPARTMENTS, STATUSES } from '../data/constants'
import { employees } from '../data/employees'

export default function Departments() {
  const deptStats = useMemo(
    () =>
      DEPARTMENTS.map((dept) => {
        const members = employees.filter((e) => e.department === dept)
        const active = members.filter((e) => e.status === STATUSES[0]).length
        const avgSalary =
          members.length > 0
            ? Math.round(members.reduce((sum, e) => sum + e.salary, 0) / members.length)
            : 0
        return { dept, total: members.length, active, avgSalary }
      }),
    [],
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-bold text-[var(--text-primary)]">Departments</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-0.5">
          {DEPARTMENTS.length} departments across the organisation
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {deptStats.map(({ dept, total, active, avgSalary }) => (
          <div
            key={dept}
            className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-5 flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30">
                <Users size={18} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
              </span>
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">{dept}</h2>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-[var(--border-color)]">
              <div>
                <p className="text-xs text-[var(--text-muted)]">Total</p>
                <p className="text-base font-bold text-[var(--text-primary)]">{total}</p>
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)]">Active</p>
                <p className="text-base font-bold text-green-600 dark:text-green-400">{active}</p>
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)]">Avg Salary</p>
                <p className="text-base font-bold text-[var(--text-primary)]">
                  ${avgSalary.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
