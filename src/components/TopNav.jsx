import { Bell, Menu, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/useTheme'
import Avatar from './Avatar'

export default function TopNav({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        padding: '0.625rem 1rem',
        backgroundColor: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-color)',
        flexShrink: 0,
      }}
    >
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

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto' }}>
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

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            paddingLeft: '0.5rem',
            borderLeft: '1px solid var(--border-color)',
          }}
        >
          <Avatar name="Touseef Ahmed" size="sm" />
          <span
            className="hidden sm:block text-sm font-medium"
            style={{ color: 'var(--text-primary)', whiteSpace: 'nowrap' }}
          >
            Touseef Ahmed
          </span>
        </div>
      </div>
    </header>
  )
}
