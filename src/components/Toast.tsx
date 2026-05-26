import { useEffect } from 'react'

type Props = {
  mensaje: string
  tipo?: 'success' | 'error' | 'info'
  onClose: () => void
}

function Toast({ mensaje, tipo = 'info', onClose }: Props) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 3000)
    return () => window.clearTimeout(timer)
  }, [onClose])

  const color = tipo === 'success' ? 'border-green-700 bg-gray-800' : tipo === 'error' ? 'border-red-700 bg-red-900' : 'border-gray-700 bg-gray-800'

  return (
    <div className={`fixed bottom-4 right-4 z-50 w-full max-w-sm rounded-xl border p-4 text-white shadow-xl ${color}`}>
      <p>{mensaje}</p>
    </div>
  )
}

export default Toast

