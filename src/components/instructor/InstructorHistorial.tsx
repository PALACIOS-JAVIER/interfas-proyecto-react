import { useMemo, useState } from 'react'
import { Search, FileText } from 'lucide-react'
import { mockInformes } from '../data'

function InstructorHistorial() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(
    () =>
      mockInformes
        .filter((item) => item.instructorId === 1)
        .filter((item) => item.mes.toLowerCase().includes(query.toLowerCase()) || item.id.toLowerCase().includes(query.toLowerCase())),
    [query],
  )
  const grouped = useMemo(() => {
    return filtered.reduce<Record<string, typeof filtered>>((acc, item) => {
      const year = item.mes.split(' ').pop() ?? '2025'
      acc[year] = acc[year] || []
      acc[year].push(item)
      return acc
    }, {})
  }, [filtered])

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">Historial de Informes</h2>
            <p className="mt-2 text-gray-400">Filtra y exporta tu historial por periodo.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar informe"
                className="w-full rounded-2xl border border-gray-700 bg-gray-900 py-3 pl-10 pr-4 text-white outline-none"
              />
            </label>
            <select className="rounded-2xl border border-gray-700 bg-gray-900 px-4 py-3 text-white">
              <option>Todos los meses</option>
              <option>Enero 2025</option>
              <option>Diciembre 2024</option>
            </select>
            <button className="rounded-2xl bg-[#39A900] px-5 py-3 text-sm font-semibold text-white hover:bg-green-700">Exportar Historial</button>
          </div>
        </div>
      </div>
      <div className="space-y-5">
        {Object.entries(grouped)
          .sort((a, b) => Number(b[0]) - Number(a[0]))
          .map(([year, items]) => (
            <div key={year} className="space-y-4">
              <h3 className="text-xl font-semibold text-white">{year}</h3>
              <div className="space-y-4">
                {items.map((informe) => (
                  <div key={informe.id} className="rounded-3xl border border-gray-700 bg-gray-800 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-lg font-semibold text-white">{informe.mes}</p>
                        <p className="text-sm text-gray-400">ID: {informe.id}</p>
                      </div>
                      <p className="text-sm text-gray-400">{informe.fechaEntrega}</p>
                    </div>
                    <div className="mt-4 grid gap-4 sm:grid-cols-3">
                      <div>
                        <p className="text-sm text-gray-400">Revisado por</p>
                        <p className="text-white">{informe.revisadoPor ?? 'Sin revisión'}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-sm text-gray-400">Observación</p>
                        <div className="mt-2 rounded-3xl bg-gray-900 p-4 text-sm text-gray-300">{informe.observacion ?? 'Sin comentarios adicionales.'}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}

export default InstructorHistorial

