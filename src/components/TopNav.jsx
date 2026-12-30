import { Bell, Menu, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/useTheme'
import Avatar from './Avatar'

export default function TopNav({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 px-4 py-3 bg-[var(--bg-surface)] border-b border-[var(--border-color)]">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open sidebar"
        className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] transition-colors lg:hidden"
      >
        <Menu size={20} />
      </button>

      <span className="text-base font-semibold text-[var(--text-primary)] lg:hidden">
        AdminPanel
      </span>

      <div className="flex items-center gap-2 ml-auto">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] transition-colors"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] transition-colors"
        >
          <Bell size={18} />
        </button>

        <div className="flex items-center gap-2 pl-2 border-l border-[var(--border-color)]">
          <Avatar name="Touseef Ahmed" size="sm" />
          <span className="hidden sm:block text-sm font-medium text-[var(--text-primary)]">
            Touseef Ahmed
          </span>
        </div>
      </div>
    </header>
  )
}
