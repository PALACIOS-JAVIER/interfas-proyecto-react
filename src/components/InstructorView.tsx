import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  Upload,
  FileText,
  User,
  Clock,
  Download,
  Bell,
  Moon,
  LogOut,
  Menu,
} from 'lucide-react'
import InstructorDashboard from './instructor/InstructorDashboard'
import InstructorCargarInforme from './instructor/InstructorCargarInforme'
import InstructorMisInformes from './instructor/InstructorMisInformes'
import InstructorCumplimiento from './instructor/InstructorCumplimiento'
import InstructorHistorial from './instructor/InstructorHistorial'
import InstructorPlantillas from './instructor/InstructorPlantillas'
import InstructorNotificaciones from './instructor/InstructorNotificaciones'
import InstructorMiCuenta from './instructor/InstructorMiCuenta'

type SectionKey = 'dashboard' | 'cargar' | 'informes' | 'cumplimiento' | 'historial' | 'plantillas' | 'notificaciones' | 'cuenta'

type MenuItem = {
  label: string
  icon: LucideIcon
  key: SectionKey
  badge?: string
}

const menuItems: MenuItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, key: 'dashboard' },
  { label: 'Cargar Informe', icon: Upload, key: 'cargar' },
  { label: 'Mis Informes', icon: FileText, key: 'informes' },
  { label: 'Mi Cumplimiento', icon: User, key: 'cumplimiento' },
  { label: 'Historial', icon: Clock, key: 'historial' },
  { label: 'Plantillas', icon: Download, key: 'plantillas' },
  { label: 'Notificaciones', icon: Bell, key: 'notificaciones', badge: '2' },
  { label: 'Mi Cuenta', icon: User, key: 'cuenta' },
]

type Props = {
  onLogout: () => void
  userName: string
}

function InstructorView({ onLogout, userName }: Props) {
  const [sectionActive, setSectionActive] = useState<SectionKey>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(true)

  const renderSection = () => {
    switch (sectionActive) {
      case 'dashboard':
        return <InstructorDashboard userName={userName} />
      case 'cargar':
        return <InstructorCargarInforme />
      case 'informes':
        return <InstructorMisInformes />
      case 'cumplimiento':
        return <InstructorCumplimiento />
      case 'historial':
        return <InstructorHistorial />
      case 'plantillas':
        return <InstructorPlantillas />
      case 'notificaciones':
        return <InstructorNotificaciones />
      case 'cuenta':
        return <InstructorMiCuenta />
      default:
        return <InstructorDashboard userName={userName} />
    }
  }

  return (
    <div className="app-layout">
      <div className="md:flex">
        <aside className={`fixed inset-x-0 top-0 z-30 border-b border-gray-200 p-4 md:static md:min-h-screen md:w-[220px] md:border-r md:border-b-0 ${sidebarOpen ? 'block' : 'hidden'} md:block app-sidebar`}>
          <div className="flex items-center justify-between md:block">
            <div>
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl app-sidebar-icon">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <p className="app-sidebar-brand">CGDSS Yamboro</p>
              <p className="app-sidebar-subtitle">Portal Instructor</p>
            </div>
            <button className="md:hidden text-gray-500" onClick={() => setSidebarOpen(false)}>
              ✕
            </button>
          </div>
          <div className="mt-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const active = sectionActive === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setSectionActive(item.key)
                    setSidebarOpen(false)
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition ${
                    active ? 'app-sidebar-link-active' : 'app-sidebar-link'
                  }`}
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.badge ? <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-semibold">{item.badge}</span> : null}
                </button>
              )
            })}
          </div>
          <div className="mt-6 border-t border-gray-200 pt-4">
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 app-button-secondary"
              onClick={() => setDarkMode((prev) => !prev)}
            >
              <span className="flex items-center gap-3 text-sm">
                <Moon className="h-4 w-4" /> Tema Oscuro
              </span>
              <span className="rounded-full bg-gray-300 px-2 py-0.5 text-xs text-gray-700">{darkMode ? 'ON' : 'OFF'}</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2 app-button-secondary"
            >
              <LogOut className="h-4 w-4" /> Cerrar Sesión
            </button>
          </div>
        </aside>

        <main className="min-h-screen flex-1 md:ml-[220px] p-4 pb-20 md:p-8 app-main">
          <div className="mb-4 flex items-center justify-between md:hidden">
            <div>
              <p className="app-sidebar-brand">CGDSS Yamboro</p>
              <p className="app-sidebar-subtitle">Portal Instructor</p>
            </div>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl app-button-secondary"
              onClick={() => setSidebarOpen((prev) => !prev)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
          {renderSection()}
        </main>
      </div>
    </div>
  )
}

export default InstructorView

