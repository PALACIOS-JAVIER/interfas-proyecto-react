import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, BellRing, FileText, Upload, CheckCircle2, Clock3 } from 'lucide-react'

function formatTime(value: number) {
  return String(value).padStart(2, '0')
}

function InstructorDashboard({ userName }: { userName: string }) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const target = new Date('2025-02-15T23:59:59')
    return Math.max(0, target.getTime() - Date.now())
  })

  useEffect(() => {
    const target = new Date('2025-02-15T23:59:59')
    const timer = setInterval(() => {
      setTimeLeft(Math.max(0, target.getTime() - Date.now()))
    }, 1000)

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
          <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-700">
            Tienes 1 informe que requiere correcciones
          </span>
          <div className="mt-4 flex flex-col gap-3">
            <p className="text-lg font-semibold">Actualiza el informe solicitado para noviembre.</p>
            <button className="inline-flex items-center gap-2 rounded-2xl accent-orange px-4 py-2 text-sm font-semibold">
              Ver ahora <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="card p-6">
          <span className="text-sm font-medium text-orange-600">Informe de Febrero 2025 pendiente de entregar</span>
          <p className="mt-3 text-gray-600">Asegúrate de cargar el documento antes de la fecha límite.</p>
          <button className="mt-5 inline-flex items-center gap-2 rounded-2xl accent-orange px-4 py-2 text-sm font-semibold">
            Ver ahora <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-2xl font-semibold">Bienvenido/a, {userName}</h2>
        <p className="mt-2 text-gray-500">Aquí tienes un resumen de tu actividad en el sistema</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card p-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl icon-green">
              <Upload className="h-5 w-5" />
            </div>
            <p className="mt-4 text-sm text-gray-500">Cargar Informe</p>
            <h3 className="mt-2 text-lg font-semibold">Sube tu informe mensual</h3>
          </div>
          <div className="card p-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl icon-dark">
              <FileText className="h-5 w-5" />
            </div>
            <p className="mt-4 text-sm text-gray-500">Mis Informes</p>
            <h3 className="mt-2 text-lg font-semibold">Ver historial completo</h3>
          </div>
          <div className="card p-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl icon-dark">
              <BellRing className="h-5 w-5" />
            </div>
            <p className="mt-4 text-sm text-gray-500">Notificaciones</p>
            <h3 className="mt-2 text-lg font-semibold">2 nuevas notificaciones</h3>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Próxima entrega</p>
              <p className="mt-2 text-4xl font-semibold tracking-tight">{countdown}</p>
            </div>
            <div className="rounded-3xl bg-gray-50 px-4 py-3 text-sm text-gray-700">15 Feb 2025</div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card p-6">
          <p className="text-sm text-gray-500">Tasa de Aprobación</p>
          <div className="mt-3 flex items-center gap-4">
            <span className="text-3xl font-semibold stat-number">75%</span>
            <div className="h-2 flex-1 rounded-full bg-gray-200">
              <div className="h-full w-3/4 rounded-full" style={{ background: 'linear-gradient(90deg,#00b140,#0aa24a)' }} />
            </div>
          </div>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-500">Entregas Puntuales</p>
          <div className="mt-3 flex items-center gap-4">
            <span className="text-3xl font-semibold text-green-700">100%</span>
            <div className="h-2 flex-1 rounded-full bg-gray-200">
              <div className="h-full w-full rounded-full" style={{ background: 'linear-gradient(90deg,#39A900,#6be77c)' }} />
            </div>
          </div>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-500">Tiempo de Revisión</p>
          <p className="mt-3 text-3xl font-semibold text-violet-600">2.5d</p>
          <p className="text-sm text-gray-500">Promedio de días</p>
        </div>
      </div>
    </div>
  )
}

export default InstructorDashboard

