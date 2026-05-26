import { useMemo, useState } from 'react'
import { FileText, Upload, Plus, Trash2, Folder, File, Save, ArrowRight } from 'lucide-react'
import { obligacionesContractuales } from '../data'

const subTabs = ['Datos Generales', 'Obligaciones', 'Desplazamientos', 'Resumen'] as const

type SubTab = (typeof subTabs)[number]

function InstructorCargarInforme() {
  const [paso, setPaso] = useState<1 | 2>(1)
  const [subTab, setSubTab] = useState<SubTab>('Datos Generales')
  const [mes, setMes] = useState('mayo')
  const [numeroContrato, setNumeroContrato] = useState('')
  const [supervisor, setSupervisor] = useState('')
  const [contratista, setContratista] = useState('')
  const [cedula, setCedula] = useState('')
  const [desplazamientos, setDesplazamientos] = useState([{ id: 1, orden: '', lugar: '', inicio: '', fin: '' }, { id: 2, orden: '', lugar: '', inicio: '', fin: '' }, { id: 3, orden: '', lugar: '', inicio: '', fin: '' }])
  const [carpetaCreada, setCarpetaCreada] = useState(false)

  const mensajeficha = useMemo(() => {
    return carpetaCreada ? 'GF - Mayo de 2026' : 'No hay carpeta creada para este mes'
  }, [carpetaCreada])

  return (
    <div className="space-y-6">
      <div className="card p-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Cargar Informe</h2>
          <p className="mt-2 text-gray-400">Sigue los pasos para generar y cargar el informe GC y GF.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="inline-flex items-center gap-2 rounded-2xl app-button-primary px-4 py-2 text-sm font-semibold">
            <FileText className="h-4 w-4" /> Cargar Borrador
          </button>
          <button className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
            <Save className="h-4 w-4" /> Guardar Borrador
          </button>
          <button className="inline-flex items-center gap-2 rounded-2xl app-button-primary px-4 py-2 text-sm font-semibold">
            <ArrowRight className="h-4 w-4" /> Generar PDF
          </button>
        </div>
      </div>

      <div className="space-y-4 card p-4">
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setPaso(1)} className={`rounded-2xl px-4 py-2 text-sm ${paso === 1 ? 'app-button-primary' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}`}>
            Paso 1: Generar Informe GC
          </button>
          <button onClick={() => setPaso(2)} className={`rounded-2xl px-4 py-2 text-sm ${paso === 2 ? 'app-button-primary' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}`}>
            Paso 2: Cargar Informe GF
          </button>
        </div>
        {paso === 1 && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 p-3">
              {subTabs.map((tab) => (
                <button key={tab} onClick={() => setSubTab(tab)} className={`rounded-2xl px-4 py-2 text-sm ${subTab === tab ? 'app-button-primary' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}`}>
                  {tab}
                </button>
              ))}
            </div>
            {subTab === 'Datos Generales' && (
              <div className="space-y-6 card p-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <p className="text-sm text-gray-400">Ciudad y Departamento</p>
                    <input readOnly value="Pitalito Huila" className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm text-gray-400">Mes</p>
                    <select value={mes} onChange={(e) => setMes(e.target.value)} className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700">
                      <option>Seleccione el mes</option>
                      <option>Enero</option>
                      <option>Febrero</option>
                      <option>Marzo</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm text-gray-400">Año</p>
                    <input readOnly value="2025" className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm text-gray-400">Número de Contrato</p>
                    <input value={numeroContrato} onChange={(e) => setNumeroContrato(e.target.value)} placeholder="Ej: 2025-001" className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <p className="text-sm text-gray-400">Nombre del Supervisor/Coordinador</p>
                    <input value={supervisor} onChange={(e) => setSupervisor(e.target.value)} className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm text-gray-400">Nombre de la Sede</p>
                    <input readOnly value="Yamboro" className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <p className="text-sm text-gray-400">Nombre Completo del Contratista</p>
                    <input value={contratista} onChange={(e) => setContratista(e.target.value)} className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm text-gray-400">Cédula de Ciudadanía</p>
                    <input value={cedula} onChange={(e) => setCedula(e.target.value)} className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                  </div>
                </div>
              </div>
            )}
            {subTab === 'Obligaciones' && (
              <div className="space-y-4">
                {obligacionesContractuales.map((obligacion, index) => (
                  <div key={index} className="card p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-700">{index + 1}</div>
                      <p className="text-green-700">{obligacion}</p>
                    </div>
                    <div className="mt-4 space-y-3">
                      <label className="block text-sm text-gray-700">Acciones Realizadas</label>
                      <textarea className="w-full rounded-2xl border border-gray-200 bg-white p-3 text-gray-700" placeholder="Describa las acciones realizadas para cumplir esta obligación" rows={4} />
                      <p className="text-sm text-gray-500">Anexo: Obligación {index + 1} — {obligacion}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {subTab === 'Desplazamientos' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Desplazamientos Realizados</h3>
                  <button onClick={() => setDesplazamientos((prev) => [...prev, { id: prev.length + 1, orden: '', lugar: '', inicio: '', fin: '' }])} className="inline-flex items-center gap-2 rounded-2xl app-button-primary px-4 py-2 text-sm font-semibold">
                    <Plus className="h-4 w-4" /> Agregar Desplazamiento
                  </button>
                </div>
                <div className="space-y-4">
                  {desplazamientos.map((item) => (
                    <div key={item.id} className="card p-5">
                      <div className="mb-4 flex items-center justify-between">
                        <h4 className="font-semibold">Desplazamiento {item.id}</h4>
                        <button onClick={() => setDesplazamientos((prev) => prev.filter((desp) => desp.id !== item.id))} className="inline-flex items-center gap-2 rounded-2xl bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-500">
                          <Trash2 className="h-4 w-4" /> Eliminar
                        </button>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <input value={item.orden} onChange={(e) => setDesplazamientos((prev) => prev.map((desp) => (desp.id === item.id ? { ...desp, orden: e.target.value } : desp)))} placeholder="No. Orden de viaje" className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                        <input value={item.lugar} onChange={(e) => setDesplazamientos((prev) => prev.map((desp) => (desp.id === item.id ? { ...desp, lugar: e.target.value } : desp)))} placeholder="Lugar de desplazamiento" className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                        <input type="date" value={item.inicio} onChange={(e) => setDesplazamientos((prev) => prev.map((desp) => (desp.id === item.id ? { ...desp, inicio: e.target.value } : desp)))} className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                        <input type="date" value={item.fin} onChange={(e) => setDesplazamientos((prev) => prev.map((desp) => (desp.id === item.id ? { ...desp, fin: e.target.value } : desp)))} className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {subTab === 'Resumen' && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold">Resumen del informe</h3>
                <p className="mt-3 text-gray-500">Vista previa simplificada del contenido del informe para generar PDF.</p>
                <div className="mt-4 space-y-3 text-sm text-gray-700">
                  <p>Ciudad: Pitalito Huila</p>
                  <p>Mes: {mes}</p>
                  <p>Año: 2026</p>
                  <p>Contratista: {contratista || 'Sin datos'}</p>
                  <p>Supervisor: {supervisor || 'Sin datos'}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {paso === 2 && (
          <div className="space-y-6 card p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <label className="text-sm text-gray-500">Mes*</label>
                <select className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700">
                  <option>Febrero</option>
                  <option>Marzo</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-sm text-gray-500">Año*</label>
                <input readOnly value="2026" className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
              </div>
              <div className="space-y-3 md:col-span-2">
                <label className="text-sm text-gray-500">Número de Contrato*</label>
                <input placeholder="Ej: 2026-001" className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-gray-700" />
              </div>
            </div>
            <div className="card border-dashed p-6 text-center">
              {carpetaCreada ? (
                <div className="space-y-3">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-orange-700">
                    <Folder className="h-8 w-8" />
                  </div>
                  <p className="text-lg font-semibold">{mensajeficha}</p>
                  <p className="text-gray-500">Vacío</p>
                  <div className="card p-4">
                    <p className="text-sm text-gray-600">Sube aquí tu Informe GF completo en PDF</p>
                    <button className="mt-4 inline-flex items-center gap-2 rounded-2xl app-button-primary px-4 py-2 text-sm font-semibold">
                      <File className="h-4 w-4" /> Seleccionar PDF
                    </button>
                    <p className="mt-2 text-xs text-gray-500">Solo PDF, máximo 50MB</p>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <button className="rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-700 hover:bg-gray-100">Guardar</button>
                    <button className="rounded-2xl app-button-primary px-4 py-3 text-sm font-semibold">Enviar Informe GF</button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-gray-50 text-gray-500">
                    <Folder className="h-10 w-10" />
                  </div>
                  <p className="text-lg font-semibold">No hay carpeta creada para este mes</p>
                  <button onClick={() => setCarpetaCreada(true)} className="inline-flex items-center gap-2 rounded-2xl app-button-primary px-5 py-3 text-sm font-semibold">
                    Crear Carpeta
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default InstructorCargarInforme

