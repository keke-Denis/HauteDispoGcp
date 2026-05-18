import { NavLink } from 'react-router-dom'
import { LayoutDashboard, LogOut, Settings, Users } from 'lucide-react'

const navigationItems = [
  {
    label: 'Dashboard',
    description: 'Vue globale',
    path: '/admin/users',
    icon: LayoutDashboard,
  },
  {
    label: 'Gestion Utilisateur',
    description: 'Comptes et accès',
    path: '/admin/users',
    icon: Users,
  },
  {
    label: 'Paramètres',
    description: 'Préférences',
    path: '/admin/settings',
    icon: Settings,
  },
]

function Sidebar() {
  return (
    <aside className="hidden w-72 flex-col border-r border-slate-200 bg-slate-50 xl:flex">
      <div className="border-b border-slate-200 px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-base font-bold text-slate-900">
            C
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Admin Suite</p>
            <h1 className="text-lg font-semibold text-slate-900">Corpium</h1>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between px-4 py-6">
        <nav className="space-y-2">
          {navigationItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                [
                  'group flex items-center gap-4 rounded-2xl px-4 py-3 transition-all duration-200',
                  isActive
                    ? 'bg-sky-100 text-slate-900'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                ].join(' ')
              }
            >
              <div className="rounded-xl bg-slate-100 p-2 text-slate-700">
                <item.icon className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="text-xs text-slate-500">{item.description}</p>
              </div>
            </NavLink>
          ))}
        </nav>

        <button className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-left text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700">
          <LogOut className="h-5 w-5" strokeWidth={1.8} />
          <span className="font-medium">Déconnexion</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
