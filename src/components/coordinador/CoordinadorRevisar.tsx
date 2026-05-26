import { useMemo, useState } from 'react'
import { Search, Check, Clipboard, Clock3 } from 'lucide-react'
import { mockInformes, mockInstructores, EstadoInforme } from '../data'
import StatusBadge from '../StatusBadge'
import Modal from '../Modal'
import Toast from '../Toast'

const tabs = ['En Revisión', 'Aprobados', 'Correcciones'] as const

type Tab = (typeof tabs)[number]

function CoordinadorRevisar() {
  const [currentTab, setCurrentTab] = useState<Tab>('En Revisión')
  const [informes, setInformes] = useState(mockInformes)
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedInforme, setSelectedInforme] = useState<typeof mockInformes[number] | null>(null)
  const [toast, setToast] = useState<{ mensaje: string; tipo: 'success' | 'error' } | null>(null)

  const filtered = useMemo(() => {
    return informes.filter((item) => {
      if (currentTab === 'En Revisión') return item.estado === 'En Revision'
      if (currentTab === 'Aprobados') return item.estado === 'Aprobado'
      return item.estado === 'Requiere Correcciones'
    })
  }, [currentTab, informes])

  const counts = useMemo(() => ({
    revisando: informes.filter((item) => item.estado === 'En Revision').length,
    aprobados: informes.filter((item) => item.estado === 'Aprobado').length,
    correcciones: informes.filter((item) => item.estado === 'Requiere Correcciones').length,
  }), [informes])

  const openModal = (informe: typeof mockInformes[number]) => {
    setSelectedInforme(informe)
    setModalOpen(true)
  }

  const approveInforme = () => {
    if (!selectedInforme) return
    setInformes((prev) => prev.map((item) => item.id === selectedInforme.id ? { ...item, estado: 'Aprobado' } : item))
    setModalOpen(false)
    setToast({ mensaje: 'Informe aprobado correctamente.', tipo: 'success' })
  }

  const requestCorrection = (informe: typeof mockInformes[number]) => {
    setInformes((prev) => prev.map((item) => item.id === informe.id ? { ...item, estado: 'Requiere Correcciones' } : item))
    setToast({ mensaje: 'Se han solicitado correcciones.', tipo: 'success' })
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-6 text-center">
          <p className="text-sm text-gray-500">En Revisión</p>
          <p className="mt-3 text-4xl font-semibold">{counts.revisando}</p>
        </div>
        <div className="card p-6 text-center">
          <p className="text-sm text-gray-500">Aprobados</p>
          <p className="mt-3 text-4xl font-semibold stat-number">{counts.aprobados}</p>
        </div>
        <div className="card p-6 text-center">
          <p className="text-sm text-gray-500">Correcciones</p>
          <p className="mt-3 text-4xl font-semibold text-orange-500">{counts.correcciones}</p>
        </div>
      </div>
      <div className="card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Revisar Informes</h2>
            <p className="mt-2 text-gray-500">Filtra por estado y revisa los informes asignados.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="inline-flex items-center gap-2 rounded-2xl app-button-primary px-4 py-3 text-sm font-semibold">
              <Clipboard className="h-4 w-4" /> Todos los periodos
            </button>
          </div>
        </div>
      </div>
      <div className="card p-3">
        <div className="grid grid-cols-3 gap-2">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setCurrentTab(tab)} className={`rounded-2xl px-4 py-3 text-sm ${currentTab === tab ? 'app-button-primary' : 'text-gray-600 hover:bg-gray-50'}`}>
              {tab} ({filtered.filter((item) => (tab === 'En Revisión' ? item.estado === 'En Revision' : tab === 'Aprobados' ? item.estado === 'Aprobado' : item.estado === 'Requiere Correcciones')).length})
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        {filtered.map((informe) => {
          const instructor = mockInstructores.find((inst) => inst.id === informe.instructorId)
          return (
            <div key={informe.id} className="card p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <p className="text-lg font-semibold">{instructor?.nombre}</p>
                    <StatusBadge estado={informe.estado} />
                    {informe.diasEspera ? <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-semibold text-orange-700">{informe.diasEspera} días esperando</span> : null}
                  </div>
                  <p className="mt-2 text-sm text-gray-400">{instructor?.cedula} · {instructor?.area}</p>
                </div>
                <div className="grid gap-2 text-sm text-gray-400">
                  <p>ID Informe: {informe.id}</p>
                  <p>Período: {informe.mes}</p>
                  <p>Fecha de Entrega: {informe.fechaEntrega}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <button className="rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">Ver Informe</button>
                {informe.estado !== 'Aprobado' ? (
                  <button onClick={() => { setSelectedInforme(informe); setModalOpen(true) }} className="rounded-2xl app-button-primary px-4 py-3 text-sm font-semibold">✓ Aprobar</button>
                ) : null}
                <button onClick={() => requestCorrection(informe)} className="rounded-2xl border border-orange-300 px-4 py-3 text-sm text-orange-600 hover:bg-orange-50">Solicitar Correcciones</button>
              </div>
            </div>
          )
        })}
      </div>
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Aprobar Informe">
        <div className="space-y-4">
          <p className="text-gray-600">Informe de {selectedInforme?.instructorId ? mockInstructores.find((inst) => inst.id === selectedInforme?.instructorId)?.nombre : ''} - {selectedInforme?.mes}</p>
          <label className="block text-sm text-gray-600">Observaciones</label>
          <textarea className="w-full rounded-2xl border border-gray-200 bg-white p-4 text-gray-700" placeholder="Agrega comentarios adicionales (opcional)..." rows={5} />
          <div className="flex justify-end gap-3">
            <button onClick={() => setModalOpen(false)} className="rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">Cancelar</button>
            <button onClick={approveInforme} className="rounded-2xl app-button-primary px-4 py-3 text-sm font-semibold">Aprobar Informe</button>
          </div>
        </div>
      </Modal>
      {toast ? <Toast mensaje={toast.mensaje} tipo={toast.tipo} onClose={() => setToast(null)} /> : null}
    </div>
  )
}

export default CoordinadorRevisar

