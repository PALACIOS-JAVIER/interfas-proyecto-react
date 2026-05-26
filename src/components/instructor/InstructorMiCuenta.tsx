import { useState } from 'react'

function InstructorMiCuenta() {
  const [editMode, setEditMode] = useState(false)
  const [nombre, setNombre] = useState('María Fernanda López Ruiz')
  const [email, setEmail] = useState('maria.lopez@sena.edu.co')
  const [telefono, setTelefono] = useState('+57 310 234 5678')
  const [direccion, setDireccion] = useState('Calle 5 #12-34, Pitalito, Huila')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-gray-700 bg-gray-800 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Mi Cuenta</h2>
          <p className="mt-2 text-gray-400">Gestiona tu información personal y seguridad.</p>
        </div>
        <button onClick={() => setEditMode((prev) => !prev)} className="rounded-2xl bg-[#39A900] px-5 py-3 text-sm font-semibold text-white hover:bg-green-700">
          {editMode ? 'Guardar Perfil' : 'Editar Perfil'}
        </button>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
          <h3 className="text-xl font-semibold text-white">Información Personal</h3>
          <div className="mt-6 space-y-4">
            <label className="block text-sm text-gray-400">Nombre</label>
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} disabled={!editMode} className="w-full rounded-2xl border border-gray-700 bg-gray-900 px-4 py-3 text-white outline-none" />
            <label className="block text-sm text-gray-400">Cédula</label>
            <input value="1023456789" readOnly className="w-full rounded-2xl border border-gray-700 bg-gray-900 px-4 py-3 text-white" />
            <label className="block text-sm text-gray-400">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} disabled={!editMode} className="w-full rounded-2xl border border-gray-700 bg-gray-900 px-4 py-3 text-white outline-none" />
            <label className="block text-sm text-gray-400">Teléfono</label>
            <input value={telefono} onChange={(e) => setTelefono(e.target.value)} disabled={!editMode} className="w-full rounded-2xl border border-gray-700 bg-gray-900 px-4 py-3 text-white outline-none" />
            <label className="block text-sm text-gray-400">Dirección</label>
            <input value={direccion} onChange={(e) => setDireccion(e.target.value)} disabled={!editMode} className="w-full rounded-2xl border border-gray-700 bg-gray-900 px-4 py-3 text-white outline-none" />
            <div className="inline-flex items-center gap-3 rounded-3xl bg-green-900 px-4 py-3 text-sm text-green-100">
              Estado del Contrato: Activo
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
          <h3 className="text-xl font-semibold text-white">Información Bancaria</h3>
          <div className="mt-6 space-y-4 text-sm text-gray-300">
            <p>Banco: Davivienda</p>
            <p>Tipo de Cuenta: Ahorros</p>
            <p>Número de Cuenta: ****5678</p>
            <p className="text-gray-500">Por seguridad, solo se muestran los últimos 4 dígitos.</p>
          </div>
        </div>
      </div>
      <div className="rounded-3xl border border-gray-700 bg-[#111827] p-6 text-gray-300">
        <h3 className="text-lg font-semibold text-white">¿Necesitas actualizar información sensible?</h3>
        <p className="mt-3 text-gray-400">Para cambios en datos como cédula, área de trabajo o información bancaria completa, contacta al departamento administrativo.</p>
        <p className="mt-4 text-sm text-gray-300">coordinacion@cgdssyamboro.sena.edu.co</p>
        <p className="text-sm text-gray-300">Tel: (608) 836-1234 Ext. 201</p>
      </div>
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
        <h3 className="text-xl font-semibold text-white">Seguridad y Privacidad</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <button className="rounded-2xl border border-gray-700 px-4 py-3 text-sm text-white hover:bg-gray-900">Cambiar Contraseña</button>
          <button className="rounded-2xl border border-gray-700 px-4 py-3 text-sm text-white hover:bg-gray-900">Notificaciones por Email</button>
          <button className="rounded-2xl border border-gray-700 px-4 py-3 text-sm text-white hover:bg-gray-900">Historial de Actividad</button>
        </div>
      </div>
    </div>
  )
}

export default InstructorMiCuenta

