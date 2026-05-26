import { useState } from 'react'
import { FileText, Download, Edit3 } from 'lucide-react'
import { obligacionesContractuales } from '../data'

function CoordinadorGestionPlantilla() {
  const [editing, setEditing] = useState(false)

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6 sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Plantilla Informe GC - Gestión Contractual</h2>
          <p className="mt-2 text-gray-400">Versión 2 - Actualizada el 14/05/2025</p>
        </div>
        <span className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white">Activa</span>
      </div>
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">Plantilla Actual</p>
            <p className="mt-2 text-gray-400">17 obligaciones contractuales</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-2xl border border-gray-700 px-4 py-3 text-sm text-white hover:bg-gray-900 inline-flex items-center gap-2">
              <Download className="h-4 w-4" /> Descargar Plantilla actual
            </button>
            <button onClick={() => setEditing((prev) => !prev)} className="rounded-2xl bg-[#39A900] px-4 py-3 text-sm font-semibold text-white hover:bg-green-700 inline-flex items-center gap-2">
              <Edit3 className="h-4 w-4" /> Editar Plantilla
            </button>
          </div>
        </div>
      </div>
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
        <h3 className="text-xl font-semibold text-white">OBLIGACIONES CONTRACTUALES</h3>
        <div className="mt-5 grid gap-4">
          {obligacionesContractuales.map((item, index) => (
            <div key={index} className="flex items-start gap-4 rounded-3xl border border-gray-700 bg-gray-900 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-900 text-green-200">✓</div>
              <p className="text-sm text-gray-200">{index + 1}. {item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CoordinadorGestionPlantilla

