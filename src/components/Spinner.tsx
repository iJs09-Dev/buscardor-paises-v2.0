import './Spinner.css'

export default function Spinner() {
  return (
    <div className="spinner col-span-full" role="status" aria-label="Cargando países">
        <div className="double-bounce1"></div>
        <div className="double-bounce2"></div>
    </div>
  )
}
