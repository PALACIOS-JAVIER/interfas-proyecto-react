import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { CheckCircle2, Clock3, Star, ShieldCheck } from 'lucide-react'

const evolutionData = [
  { mes: 'Sep', cal: 7.8 },
  { mes: 'Oct', cal: 8.2 },
  { mes: 'Nov', cal: 8.5 },
  { mes: 'Dic', cal: 9.0 },
  { mes: 'Ene', cal: 9.1 },
  { mes: 'Feb', cal: 9.2 },
]

const distributionData = [
  { category: 'Aprobados', value: 5 },
  { category: 'Correcciones', value: 2 },
  { category: 'Pendientes', value: 1 },
]

function InstructorCumplimiento() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
        <h2 className="text-2xl font-semibold text-white">Mi Cumplimiento</h2>
        <p className="mt-2 text-gray-400">Consulta tu evaluación general y evolución de informes.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-gray-700 bg-green-900 p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-black/20 text-5xl font-bold text-white">9.2</div>
          <p className="text-sm text-gray-300">Calificación General</p>
          <span className="mt-3 inline-flex rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">Excelente</span>
          <p className="mt-3 text-gray-200">Basado en 4 informes entregados</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
            <div className="flex items-center gap-3 text-[#39A900]">
              <CheckCircle2 className="h-5 w-5" />
              <p className="text-sm font-semibold text-white">Tasa de Aprobación</p>
            </div>
            <p className="mt-4 text-3xl font-semibold text-[#39A900]">75%</p>
            <div className="mt-4 h-2 rounded-full bg-gray-700">
              <div className="h-full w-3/4 rounded-full bg-[#39A900]" />
            </div>
          </div>
          <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
            <div className="flex items-center gap-3 text-green-400">
              <Star className="h-5 w-5" />
              <p className="text-sm font-semibold text-white">Puntualidad</p>
            </div>
            <p className="mt-4 text-3xl font-semibold text-green-300">100%</p>
            <div className="mt-4 h-2 rounded-full bg-gray-700">
              <div className="h-full w-full rounded-full bg-green-500" />
            </div>
          </div>
          <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
            <div className="flex items-center gap-3 text-violet-300">
              <ShieldCheck className="h-5 w-5" />
              <p className="text-sm font-semibold text-white">Calidad</p>
            </div>
            <p className="mt-4 text-3xl font-semibold text-violet-300">85%</p>
            <div className="mt-4 h-2 rounded-full bg-gray-700">
              <div className="h-full w-5/6 rounded-full bg-violet-500" />
            </div>
          </div>
          <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
            <div className="flex items-center gap-3 text-orange-300">
              <Clock3 className="h-5 w-5" />
              <p className="text-sm font-semibold text-white">1ª Revisión</p>
            </div>
            <p className="mt-4 text-3xl font-semibold text-orange-300">2.5d</p>
            <p className="mt-2 text-sm text-gray-400">Promedio de días</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Evolución de Calificaciones</h3>
            <span className="text-sm text-gray-400">Últimos 6 meses</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={evolutionData}>
                <CartesianGrid stroke="#2d3748" strokeDasharray="3 3" />
                <XAxis dataKey="mes" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151' }} itemStyle={{ color: '#fff' }} />
                <Line type="monotone" dataKey="cal" stroke="#39A900" strokeWidth={3} dot={{ r: 4, fill: '#39A900' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
          <h3 className="text-lg font-semibold text-white">Distribución de Informes</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distributionData} layout="vertical">
                <CartesianGrid stroke="#2d3748" strokeDasharray="3 3" />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis type="category" dataKey="category" stroke="#94a3b8" width={110} />
                <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151' }} itemStyle={{ color: '#fff' }} />
                <Bar dataKey="value" fill="#39A900" radius={[8, 8, 8, 8]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InstructorCumplimiento

