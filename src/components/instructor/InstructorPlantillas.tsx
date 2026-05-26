import { mockTemplates } from '../data'
import { Download, FileText, FileSpreadsheet, FileVideo, FileText as FileWord } from 'lucide-react'

const icons = {
  PDF: FileText,
  Excel: FileSpreadsheet,
  Word: FileWord,
  Video: FileVideo,
}

function InstructorPlantillas() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6">
        <h2 className="text-2xl font-semibold text-white">Plantillas y Documentos</h2>
        <p className="mt-2 text-gray-400">Descarga los documentos oficiales para tu informe mensual.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {mockTemplates.map((item) => {
          const Icon = icons[item.type as keyof typeof icons] ?? FileText
          return (
            <div key={item.id} className="rounded-3xl border border-gray-700 bg-gray-800 p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gray-900 text-[#39A900]">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">{item.title}</p>
                  <p className="text-sm text-gray-400">{item.type} · {item.size} · {item.version} · {item.date}</p>
                </div>
              </div>
              <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#39A900] px-4 py-3 text-sm font-semibold text-white hover:bg-green-700">
                <Download className="h-4 w-4" /> Descargar Plantilla
              </button>
            </div>
          )
        })}
      </div>
      <div className="rounded-3xl border border-gray-700 bg-gray-800 p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xl font-semibold text-white">Tutorial de Carga de Informes</p>
            <p className="mt-2 text-gray-400">Video tutorial sobre cómo cargar correctamente los informes.</p>
          </div>
          <div className="inline-flex items-center gap-3 rounded-3xl bg-violet-900 px-4 py-3 text-sm text-violet-100">
            <FileVideo className="h-5 w-5" /> 25 MB · v1.0
          </div>
        </div>
      </div>
    </div>
  )
}

export default InstructorPlantillas

