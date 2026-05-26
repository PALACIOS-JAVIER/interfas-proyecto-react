type Props = {
  valor: number
  color: string
}

function ProgressBar({ valor, color }: Props) {
  return (
    <div className="h-2 w-full rounded-full bg-gray-700 overflow-hidden">
      <div className="h-full rounded-full" style={{ width: `${valor}%`, backgroundColor: color }} />
    </div>
  )
}

export default ProgressBar

