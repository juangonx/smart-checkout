import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function CarritoResumen() {
  const { subtotal, iva, total, ivaRate, items } = useCart()
  const envio = 0

  return (
    <div className="mt-3">
      <h5 className="mb-3">Resumen del pedido</h5>

      <div className="d-flex justify-content-between">
        <span>Subtotal:</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="d-flex justify-content-between">
        <span>IVA ({(ivaRate * 100).toFixed(0)}%):</span>
        <span>${iva.toFixed(2)}</span>
      </div>

      <div className="d-flex justify-content-between">
        <span>Envío:</span>
        <span>{envio === 0 ? 'Gratis' : `$${envio.toFixed(2)}`}</span>
      </div>

      <hr />

      <div className="d-flex justify-content-between fs-4 fw-bold">
        <span>Total:</span>
        <span>${(total + envio).toFixed(2)} USD</span>
      </div>

      <Link
        to="/checkout"
        className={`btn btn-dark w-100 mt-3 py-3 ${items.length === 0 ? 'disabled' : ''}`}
      >
        Procesar Pago
      </Link>
    </div>
  )
}

export default CarritoResumen