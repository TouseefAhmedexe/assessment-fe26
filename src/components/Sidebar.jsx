import {
  Building2,
  LayoutDashboard,
  Settings,
  Users,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { NAV_LINKS } from '../data/constants'

const ICONS = {
  LayoutDashboard,
  Users,
  Building2,
  Settings,
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        style={{
          width: '240px',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          backgroundColor: 'var(--bg-sidebar)',
          color: '#f1f5f9',
        }}
        className={`
          fixed top-0 left-0 z-30
          lg:static lg:z-auto lg:translate-x-0
          transition-transform duration-200
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem 1.25rem',
            borderBottom: '1px solid #334155',
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', letterSpacing: '-0.01em' }}>
            AdminPanel
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 transition-colors lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <nav
          style={{ flex: 1, overflowY: 'auto', padding: '1rem 0.75rem' }}
          aria-label="Main navigation"
        >
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {NAV_LINKS.map(({ label, path, icon }) => {
              const Icon = ICONS[icon]
              return (
                <li key={path}>
                  <NavLink
                    to={path}
                    end={path === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                      }`
                    }
                  >
                    <Icon size={18} aria-hidden="true" />
                    {label}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>

        <div
          style={{
            padding: '1rem 1.25rem',
            borderTop: '1px solid #334155',
            fontSize: '0.75rem',
            color: '#64748b',
            flexShrink: 0,
          }}
        >
          v1.0.0
        </div>
      </aside>
    </>
  )
}
