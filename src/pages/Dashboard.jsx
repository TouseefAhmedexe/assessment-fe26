import { Briefcase, Building2, TrendingUp, Users } from 'lucide-react'
import { useMemo } from 'react'
import Avatar from '../components/Avatar'
import Badge from '../components/Badge'
import { DEPARTMENTS, STATUSES } from '../data/constants'
import { employees } from '../data/employees'

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-5">
      <span className={`flex items-center justify-center w-12 h-12 rounded-xl ${color}`}>
        <Icon size={22} className="text-white" aria-hidden="true" />
      </span>
      <div>
        <p className="text-sm text-[var(--text-secondary)]">{label}</p>
        <p className="text-2xl font-bold text-[var(--text-primary)]">{value}</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const stats = useMemo(() => {
    const byStatus = {}
    for (const s of STATUSES) {
      byStatus[s] = employees.filter((e) => e.status === s).length
    }
    const totalSalary = employees.reduce((sum, e) => sum + e.salary, 0)
    const avgSalary = Math.round(totalSalary / employees.length)
    return {
      total: employees.length,
      active: byStatus[STATUSES[0]] ?? 0,
      departments: DEPARTMENTS.length,
      avgSalary,
    }
  }, [])

  const recentEmployees = useMemo(
    () => [...employees].sort((a, b) => b.joinedAt.localeCompare(a.joinedAt)).slice(0, 5),
    [],
  )

  const deptCounts = useMemo(() => {
    const counts = {}
    for (const dept of DEPARTMENTS) {
      counts[dept] = employees.filter((e) => e.department === dept).length
    }
    return counts
  }, [])

  const topDepts = useMemo(
    () =>
      DEPARTMENTS.map((dept) => ({ dept, count: deptCounts[dept] }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 4),
    [deptCounts],
  )

  const maxCount = topDepts[0]?.count ?? 1

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-bold text-[var(--text-primary)]">Dashboard</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-0.5">
          Overview of your organisation
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Employees" value={stats.total} icon={Users} color="bg-blue-500" />
        <StatCard label="Active Employees" value={stats.active} icon={TrendingUp} color="bg-green-500" />
        <StatCard label="Departments" value={stats.departments} icon={Building2} color="bg-purple-500" />
        <StatCard
          label="Avg. Salary"
          value={`$${stats.avgSalary.toLocaleString()}`}
          icon={Briefcase}
          color="bg-orange-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
            Recent Hires
          </h2>
          <ul className="flex flex-col gap-3">
            {recentEmployees.map((emp) => (
              <li key={emp.id} className="flex items-center gap-3">
                <Avatar name={emp.name} size="sm" />
                <div className="flex-1" style={{ minWidth: 0, overflow: 'hidden' }}>
                  <p className="text-sm font-medium text-[var(--text-primary)]" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {emp.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {emp.department} · {emp.role}
                  </p>
                </div>
                <Badge status={emp.status} />
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
            Top Departments by Headcount
          </h2>
          <ul className="flex flex-col gap-3">
            {topDepts.map(({ dept, count }) => (
              <li key={dept}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--text-primary)]">{dept}</span>
                  <span className="text-[var(--text-secondary)]">{count}</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-surface-alt)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all duration-500"
                    style={{ width: `${(count / maxCount) * 100}%` }}
                    role="progressbar"
                    aria-valuenow={count}
                    aria-valuemin={0}
                    aria-valuemax={maxCount}
                    aria-label={`${dept} headcount`}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
