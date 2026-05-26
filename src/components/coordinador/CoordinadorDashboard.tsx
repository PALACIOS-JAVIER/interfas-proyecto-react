import { useEffect, useMemo, useState } from 'react'
import { Users, Clock3, CheckCircle2, TrendingUp } from 'lucide-react'

function formatTime(value: number) {
  return String(value).padStart(2, '0')
}

function CoordinadorDashboard({ userName }: { userName: string }) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const target = new Date('2025-02-15T23:59:59')
    return Math.max(0, target.getTime() - Date.now())
  })

  useEffect(() => {
    const target = new Date('2025-02-15T23:59:59')
    const timer = setInterval(() => setTimeLeft(Math.max(0, target.getTime() - Date.now())), 1000)
    return () => clearInterval(timer)
  }, [])

  const countdown = useMemo(() => {
    const seconds = Math.max(0, Math.floor(timeLeft / 1000))
    const days = Math.floor(seconds / 86400)
    const hours = Math.floor((seconds % 86400) / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${formatTime(days)}:${formatTime(hours)}:${formatTime(minutes)}:${formatTime(secs)}`
  }, [timeLeft])

  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-[1.5fr_0.9fr]">
        <div className="card p-6">
          <p className="text-sm font-medium text-orange-600">15 informes pendientes de revisar. Revisa antes de la fecha de pago.</p>
          <button className="mt-4 inline-flex items-center gap-2 rounded-2xl accent-orange px-4 py-2 text-sm font-semibold transition">
            Revisar ahora
          </button>
        </div>
        <div className="card p-6">
          <p className="text-sm font-medium text-orange-600">3 informes con más de 2 días de espera</p>
          <button className="mt-4 inline-flex items-center gap-2 rounded-2xl accent-orange px-4 py-2 text-sm font-semibold transition">
            Revisar ahora
          </button>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-2xl font-semibold">Bienvenido/a, {userName}</h2>
        <p className="mt-2 text-gray-500">Resumen de actividad y seguimiento de informes.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <div className="card p-6">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl icon-green">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Instructores Activos</p>
              <p className="text-2xl font-semibold stat-number">235</p>
              <p className="text-xs text-gray-500">de 247 total</p>
            </div>
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl accent-orange">
              <Clock3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pendientes de Revisar</p>
              <p className="text-2xl font-semibold">15</p>
              <p className="text-xs text-gray-500">requieren atención</p>
            </div>
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl icon-green">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Informes Revisados</p>
              <p className="text-2xl font-semibold stat-number">232</p>
              <p className="text-xs text-gray-500">este mes</p>
            </div>
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl icon-dark">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Tasa de Aprobación</p>
              <p className="text-2xl font-semibold">89%</p>
              <p className="text-xs text-gray-500">promedio general</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-gray-700 bg-orange-900 p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-orange-700 text-orange-100">
            <Clock3 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-semibold text-white">3 informe(s) esperando revisión</p>
            <p className="mt-2 text-gray-200">Algunos informes llevan más de 2 días sin revisar. Prioriza los casos más urgentes.</p>
            <button className="mt-4 rounded-2xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-500">
              Revisar Ahora
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-400">Fecha límite entregas</p>
            <p className="mt-2 text-3xl font-semibold text-white">{countdown}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoordinadorDashboard

