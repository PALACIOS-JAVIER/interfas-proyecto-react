import { useState } from 'react'
import { Users, Download, Trash2, Eye } from 'lucide-react'
import { mockInstructores } from '../data'
import StatusBadge from '../StatusBadge'

function CoordinadorInstructores() {
  const [estadoActivo, setEstadoActivo] = useState<'Activos' | 'Inactivos'>('Activos')
  const activos = mockInstructores.filter((item) => item.estado === 'Activo')
  const inactivos = mockInstructores.filter((item) => item.estado !== 'Activo')

  const lista = estadoActivo === 'Activos' ? activos : inactivos

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6 sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Instructores</h2>
          <p className="mt-2 text-gray-400">Gestiona los instructores activos e inactivos en el sistema.</p>
        </div>
        <div className="mt-4 flex gap-2 sm:mt-0">
          <button onClick={() => setEstadoActivo('Activos')} className={`rounded-2xl px-4 py-3 text-sm ${estadoActivo === 'Activos' ? 'app-button-primary' : 'text-gray-300 hover:bg-gray-900'}`}>
            Activos ({activos.length})
          </button>
          <button onClick={() => setEstadoActivo('Inactivos')} className={`rounded-2xl px-4 py-3 text-sm ${estadoActivo === 'Inactivos' ? 'app-button-primary' : 'text-gray-300 hover:bg-gray-900'}`}>
            Inactivos ({inactivos.length})
          </button>
        </div>
      </div>
      <div className="space-y-4">
        {lista.map((instructor) => (
          <div key={instructor.id} className={`rounded-3xl border border-gray-700 bg-gray-800 p-6 ${instructor.estado !== 'Activo' ? 'opacity-60' : ''}`}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-900 text-white text-lg font-semibold">
                  {instructor.nombre.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">{instructor.nombre}</p>
                  <p className="text-sm text-gray-400">{instructor.cedula}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-green-900 px-3 py-1 text-xs font-semibold text-green-200">{instructor.area}</span>
                <StatusBadge estado={instructor.estado} />
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="text-white">{instructor.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Teléfono</p>
                <p className="text-white">{instructor.telefono}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Fecha Ingreso</p>
                <p className="text-white">{instructor.fechaIngreso}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-400">Tasa de Aprobación: <span className="text-white font-semibold">{instructor.tasaAprobacion}%</span></p>
              <div className="flex flex-wrap gap-2">
                <button className="inline-flex items-center gap-2 rounded-2xl border border-gray-700 px-4 py-3 text-sm text-white hover:bg-gray-900"><Eye className="h-4 w-4" /> Ver Perfil</button>
                <button className="inline-flex items-center gap-2 rounded-2xl border border-gray-700 px-4 py-3 text-sm text-white hover:bg-gray-900"><Download className="h-4 w-4" /> Descargar Historial</button>
                <button className="inline-flex items-center gap-2 rounded-2xl border border-red-700 px-4 py-3 text-sm text-red-300 hover:bg-red-700/10"><Trash2 className="h-4 w-4" /> Eliminar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CoordinadorInstructores

