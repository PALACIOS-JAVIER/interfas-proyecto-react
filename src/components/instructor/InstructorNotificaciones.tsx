import { useMemo, useState } from 'react'
import { Bell, Check, Eye, Trash2 } from 'lucide-react'
import { mockNotificaciones, Notificacion } from '../data'

const tabs = ['Todas', 'No Leídas', 'Leídas'] as const

type Tab = (typeof tabs)[number]

function InstructorNotificaciones() {
  const [seleccion, setSeleccion] = useState<Tab>('Todas')
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>(mockNotificaciones)

  const unreadCount = useMemo(() => notificaciones.filter((item) => !item.leida).length, [notificaciones])
  const filtered = useMemo(() => {
    if (seleccion === 'No Leídas') return notificaciones.filter((item) => !item.leida)
    if (seleccion === 'Leídas') return notificaciones.filter((item) => item.leida)
    return notificaciones
  }, [seleccion, notificaciones])

  const marcarTodas = () => setNotificaciones((items) => items.map((item) => ({ ...item, leida: true })))
  const marcarLeida = (id: number) => setNotificaciones((items) => items.map((item) => (item.id === id ? { ...item, leida: true } : item)))
  const eliminar = (id: number) => setNotificaciones((items) => items.filter((item) => item.id !== id))

  const badgeStyle = (tipo: string) => {
    if (tipo === 'correccion') return 'bg-orange-500 text-orange-100'
    if (tipo === 'aprobado') return 'bg-green-500 text-green-100'
    return 'bg-gray-500 text-gray-100'
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6 sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Notificaciones</h2>
          <p className="mt-2 text-gray-400">Tienes {unreadCount} notificaciones sin leer</p>
        </div>
        <button onClick={marcarTodas} className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-[#39A900] px-4 py-3 text-sm text-[#39A900] hover:bg-[#39A900]/10 sm:mt-0">
          <Check className="h-4 w-4" /> Marcar todas como leídas
        </button>
      </div>
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-3">
        <div className="grid grid-cols-3 gap-2 rounded-3xl bg-gray-900 p-2">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setSeleccion(tab)} className={`rounded-2xl px-4 py-3 text-sm ${seleccion === tab ? 'bg-[#39A900] text-white' : 'text-gray-300 hover:bg-gray-800'}`}>
              {tab} ({tab === 'Todas' ? notificaciones.length : tab === 'No Leídas' ? unreadCount : notificaciones.length - unreadCount})
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        {filtered.map((item) => (
          <div key={item.id} className={`rounded-3xl border border-gray-700 p-5 ${item.leida ? 'bg-gray-900 opacity-80' : 'bg-gray-800'}`}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-center gap-3">
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${badgeStyle(item.tipo)}`}>
                  <Bell className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-lg font-semibold text-white">{item.titulo}</p>
                    {!item.leida ? <span className="rounded-full bg-[#39A900] px-2 py-1 text-[11px] font-semibold text-green-100">Nueva</span> : null}
                  </div>
                  <p className="mt-2 max-w-2xl text-sm text-gray-400">{item.descripcion}</p>
                </div>
              </div>
              <div className="space-y-2 text-right text-xs text-gray-500">
                <p>{item.fecha}</p>
                {item.fechaExacta ? <p>{item.fechaExacta}</p> : null}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {!item.leida ? (
                <button onClick={() => marcarLeida(item.id)} className="rounded-2xl bg-[#39A900] px-4 py-2 text-sm font-semibold text-white hover:bg-green-700">
                  <Check className="h-4 w-4" /> Marcar como leída
                </button>
              ) : null}
              <button className="rounded-2xl border border-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-900 inline-flex items-center gap-2">
                <Eye className="h-4 w-4" /> Ver Informe
              </button>
              <button onClick={() => eliminar(item.id)} className="rounded-2xl border border-red-700 px-4 py-2 text-sm text-red-300 hover:bg-red-700/10 inline-flex items-center gap-2">
                <Trash2 className="h-4 w-4" /> Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default InstructorNotificaciones

