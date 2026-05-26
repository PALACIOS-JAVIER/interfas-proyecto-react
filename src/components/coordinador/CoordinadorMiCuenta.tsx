import { useState } from 'react'

function CoordinadorMiCuenta() {
  const [resumenDiario, setResumenDiario] = useState(true)
  const [notificacionesEspera, setNotificacionesEspera] = useState(true)
  const [correoSemanal, setCorreoSemanal] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-gray-700 bg-gray-800 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Mi Cuenta</h2>
          <p className="mt-2 text-gray-400">Configura tus alertas y preferencias de reporte.</p>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
          <h3 className="text-xl font-semibold text-white">Información Personal</h3>
          <div className="mt-6 space-y-4 text-sm text-gray-300">
            <p>Nombre: Ana María López Coordinadora</p>
            <p>Rol: Coordinadora Académica</p>
            <p>Email: coordinacion@sena.edu.co</p>
          </div>
        </div>
        <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
          <h3 className="text-xl font-semibold text-white">Configuración de Reportes</h3>
          <div className="mt-6 space-y-4">
            <label className="flex items-center justify-between rounded-2xl border border-gray-700 bg-gray-900 px-4 py-4">
              <span className="text-sm text-gray-200">Recibir resumen diario de informes pendientes</span>
              <input type="checkbox" checked={resumenDiario} onChange={(e) => setResumenDiario(e.target.checked)} className="h-5 w-10 cursor-pointer appearance-none rounded-full border border-gray-600 bg-gray-700 checked:bg-[#39A900] outline-none" />
            </label>
            <label className="flex items-center justify-between rounded-2xl border border-gray-700 bg-gray-900 px-4 py-4">
              <span className="text-sm text-gray-200">Notificaciones de informes con más de 2 días en espera</span>
              <input type="checkbox" checked={notificacionesEspera} onChange={(e) => setNotificacionesEspera(e.target.checked)} className="h-5 w-10 cursor-pointer appearance-none rounded-full border border-gray-600 bg-gray-700 checked:bg-[#39A900] outline-none" />
            </label>
            <label className="flex items-center justify-between rounded-2xl border border-gray-700 bg-gray-900 px-4 py-4">
              <span className="text-sm text-gray-200">Correo semanal de estadísticas</span>
              <input type="checkbox" checked={correoSemanal} onChange={(e) => setCorreoSemanal(e.target.checked)} className="h-5 w-10 cursor-pointer appearance-none rounded-full border border-gray-600 bg-gray-700 checked:bg-[#39A900] outline-none" />
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoordinadorMiCuenta

