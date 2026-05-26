import { EstadoInforme } from './data'

type Props = {
  estado: EstadoInforme | string
}

function StatusBadge({ estado }: Props) {
  const styles: Record<string, string> = {
    Aprobado: 'badge-green',
    'Pendiente de Entrega': 'bg-yellow-100 text-yellow-700',
    'En Revision': 'accent-orange',
    'Requiere Correcciones': 'accent-orange',
    Activo: 'badge-green',
    Inactivo: 'bg-gray-100 text-gray-700',
    'Corrección Solicitada': 'accent-orange',
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${styles[estado] ?? 'bg-gray-700 text-gray-300'}`}>
      {estado}
    </span>
  )
}

export default StatusBadge

