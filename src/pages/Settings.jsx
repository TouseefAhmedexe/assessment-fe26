import { Moon, Sun } from 'lucide-react'
import Button from '../components/Button'
import { useTheme } from '../context/useTheme'

export default function Settings() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex flex-col gap-6 max-w-xl">
      <div>
        <h1 className="text-xl font-bold text-[var(--text-primary)]">Settings</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-0.5">
          Manage your preferences
        </p>
      </div>

      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] divide-y divide-[var(--border-color)]">
        <div className="flex items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            {theme === 'dark' ? (
              <Moon size={18} className="text-[var(--text-secondary)]" aria-hidden="true" />
            ) : (
              <Sun size={18} className="text-[var(--text-secondary)]" aria-hidden="true" />
            )}
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">Theme</p>
              <p className="text-xs text-[var(--text-muted)]">
                Currently using {theme} mode
              </p>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={toggleTheme}>
            Switch to {theme === 'dark' ? 'light' : 'dark'} mode
          </Button>
        </div>

        <div className="flex items-center justify-between gap-4 p-5">
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">Version</p>
            <p className="text-xs text-[var(--text-muted)]">Admin Dashboard v1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  )
}
