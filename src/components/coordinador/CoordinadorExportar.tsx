import { useState } from 'react'
import { FileText, Table, Printer } from 'lucide-react'
import { mockInstructores } from '../data'

function CoordinadorExportar() {
  const [instructor, setInstructor] = useState('Todos los instructores')
  const [mes, setMes] = useState('Todos los meses')
  const [ano, setAno] = useState('2025')
  const [incluyeEstadisticas, setIncluyeEstadisticas] = useState(true)
  const [incluyeObservaciones, setIncluyeObservaciones] = useState(true)
  const [incluyeCorrecciones, setIncluyeCorrecciones] = useState(false)

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h2 className="text-2xl font-semibold">Exportar e Imprimir Informes</h2>
        <p className="mt-2 text-gray-500">Genera reportes en PDF o Excel del sistema.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="card p-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-white">Configuración del Reporte</h3>
            <div className="mt-4 grid gap-4">
              <select value={instructor} onChange={(e) => setInstructor(e.target.value)} className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700">
                <option>Todos los instructores</option>
                {mockInstructores.map((inst) => (
                  <option key={inst.id}>{inst.nombre}</option>
                ))}
              </select>
              <select value={mes} onChange={(e) => setMes(e.target.value)} className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700">
                <option>Todos los meses</option>
                <option>Enero</option>
                <option>Febrero</option>
              </select>
              <select value={ano} onChange={(e) => setAno(e.target.value)} className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700">
                <option>2025</option>
                <option>2024</option>
              </select>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Contenido del Reporte</h3>
            <div className="mt-4 space-y-3">
              <label className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
                <input type="checkbox" checked={incluyeEstadisticas} onChange={(e) => setIncluyeEstadisticas(e.target.checked)} className="h-4 w-4 rounded border-gray-300 bg-white text-green-600" />
                <span className="text-sm text-gray-700">Incluir estadísticas generales</span>
              </label>
              <label className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
                <input type="checkbox" checked={incluyeObservaciones} onChange={(e) => setIncluyeObservaciones(e.target.checked)} className="h-4 w-4 rounded border-gray-300 bg-white text-green-600" />
                <span className="text-sm text-gray-700">Incluir observaciones del coordinador</span>
              </label>
              <label className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
                <input type="checkbox" checked={incluyeCorrecciones} onChange={(e) => setIncluyeCorrecciones(e.target.checked)} className="h-4 w-4 rounded border-gray-300 bg-white text-green-600" />
                <span className="text-sm text-gray-700">Incluir historial de correcciones</span>
              </label>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-500"><FileText className="h-4 w-4" /> Exportar PDF</button>
            <button className="inline-flex items-center justify-center gap-2 rounded-2xl app-button-primary px-4 py-3 text-sm font-semibold"><Table className="h-4 w-4" /> Exportar Excel</button>
            <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"><Printer className="h-4 w-4" /> Imprimir</button>
          </div>
        </div>
        <div className="card p-6 text-center border-dashed">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl icon-dark">
            <div className="text-3xl font-bold">S</div>
          </div>
          <p className="text-lg font-semibold">CGDSS Yamboro</p>
          <p className="mt-2 text-gray-500">Tecnoparque SENA - Pitalito, Huila</p>
          <p className="mt-4 text-gray-500">Reporte de Informes Mensuales</p>
          <div className="mt-4 text-left text-sm text-gray-300">
            <p>Instructor: {instructor}</p>
            <p>Período: {mes} {ano}</p>
            <div className="mt-3 space-y-2">
              <p>Contenido incluido:</p>
              <ul className="list-inside list-disc text-gray-400">
                <li>{incluyeEstadisticas ? '✓ Estadísticas generales' : '× Estadísticas generales'}</li>
                <li>{incluyeObservaciones ? '✓ Observaciones del coordinador' : '× Observaciones del coordinador'}</li>
                <li>{incluyeCorrecciones ? '✓ Historial de correcciones' : '× Historial de correcciones'}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoordinadorExportar

