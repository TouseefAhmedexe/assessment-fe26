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
        className={`fixed top-0 left-0 z-30 h-full w-60 flex flex-col bg-[var(--bg-sidebar)] text-slate-100 transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">
          <span className="text-lg font-bold tracking-tight text-white">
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

        <nav className="flex-1 overflow-y-auto py-4 px-3" aria-label="Main navigation">
          <ul className="flex flex-col gap-1">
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

        <div className="px-5 py-4 border-t border-slate-700 text-xs text-slate-500">
          v1.0.0
        </div>
      </aside>
    </>
  )
}
