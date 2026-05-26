import { useMemo, useState } from 'react'
import { mockInformes, mockInstructores } from '../data'

function CoordinadorHistorial() {
  const [instructor, setInstructor] = useState('Todos los instructores')
  const [mes, setMes] = useState('Todos los meses')

  const filtered = useMemo(() => {
    return mockInformes.filter((item) => {
      const instructorMatch = instructor === 'Todos los instructores' || mockInstructores.find((inst) => inst.id === item.instructorId)?.nombre === instructor
      const mesMatch = mes === 'Todos los meses' || item.mes === mes
      return instructorMatch && mesMatch
    })
  }, [instructor, mes])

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
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">Historial de Informes</h2>
            <p className="mt-2 text-gray-400">Consulta el historial completo de todos los instructores.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <select value={instructor} onChange={(e) => setInstructor(e.target.value)} className="rounded-2xl border border-gray-700 bg-gray-900 px-4 py-3 text-white">
              <option>Todos los instructores</option>
              {mockInstructores.map((inst) => (
                <option key={inst.id}>{inst.nombre}</option>
              ))}
            </select>
            <select value={mes} onChange={(e) => setMes(e.target.value)} className="rounded-2xl border border-gray-700 bg-gray-900 px-4 py-3 text-white">
              <option>Todos los meses</option>
              <option>Enero 2025</option>
              <option>Diciembre 2024</option>
              <option>Noviembre 2024</option>
            </select>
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
                {items.map((informe) => {
                  const instructorData = mockInstructores.find((inst) => inst.id === informe.instructorId)
                  return (
                    <div key={informe.id} className="rounded-3xl border border-gray-700 bg-gray-800 p-5">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-lg font-semibold text-white">{informe.mes}</p>
                          <p className="text-sm text-gray-400">ID: {informe.id}</p>
                          <p className="text-sm text-gray-400">Instructor: {instructorData?.nombre}</p>
                        </div>
                        <p className="text-sm text-gray-400">Revisado por: {informe.revisadoPor ?? 'Pendiente'}</p>
                      </div>
                      <div className="mt-4 rounded-3xl bg-gray-900 p-4 text-sm text-gray-300">{informe.observacion ?? 'Sin observaciones adicionales.'}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}

export default CoordinadorHistorial

