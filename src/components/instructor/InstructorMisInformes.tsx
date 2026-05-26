import { useMemo } from 'react'
import { FileText, Download } from 'lucide-react'
import StatusBadge from '../StatusBadge'
import { mockInformes } from '../data'

function InstructorMisInformes() {
  const informes = useMemo(() => mockInformes.filter((item) => item.instructorId === 1), [])

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
        <h2 className="text-2xl font-semibold text-white">Mis Informes</h2>
        <p className="mt-2 text-gray-400">Revisa el estado de tus entregas y accede a los detalles.</p>
      </div>
      <div className="space-y-5">
        {informes.map((informe) => (
          <div key={informe.id} className={`rounded-3xl border border-gray-700 p-6 ${informe.estado === 'Requiere Correcciones' ? 'bg-orange-900' : 'bg-gray-800'}`}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{informe.mes}</h3>
                <p className="text-sm text-gray-400">ID: {informe.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge estado={informe.estado} />
              </div>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-sm text-gray-400">Fecha de Entrega</p>
                <p className="text-white">{informe.fechaEntrega}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Fecha de Revisión</p>
                <p className="text-white">{informe.fechaRevision ?? 'Pendiente'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Revisado por</p>
                <p className="text-white">{informe.revisadoPor ?? 'Sin revisión'}</p>
              </div>
            </div>
            {informe.observacion ? (
              <div className="mt-5 rounded-3xl bg-gray-900 p-4 text-sm text-gray-300">
                {informe.observacion}
              </div>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-3">
              {informe.estado === 'Requiere Correcciones' ? (
                <button className="rounded-2xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-500">Cargar Corrección</button>
              ) : null}
              <button className="rounded-2xl border border-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-900">Ver Detalle</button>
              <button className="rounded-2xl border border-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-900">Descargar PDF</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default InstructorMisInformes

