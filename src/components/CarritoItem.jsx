import { useCart } from '../context/CartContext'

function CarritoItem({ producto }) {
  const { actualizarCantidad, eliminarProducto } = useCart()

  return (
    <li className="list-group-item d-flex align-items-center">
      <img
        src={producto.imagen}
        alt={producto.nombre}
        className="rounded"
        width="50"
        height="50"
        style={{ objectFit: 'contain' }}
      />
      <div className="ms-3 flex-grow-1">
        <h6 className="mb-0">{producto.nombre}</h6>
        <small className="text-muted">{producto.variant}</small>
        <div className="d-flex justify-content-between align-items-center mt-1">
          <div className="btn-group btn-group-sm" role="group">
            <button
              className="btn btn-outline-secondary"
              onClick={() => actualizarCantidad(producto.id, producto.cantidad - 1)}
            >
              −
            </button>
            <span className="btn btn-light disabled">{producto.cantidad}</span>
            <button
              className="btn btn-outline-secondary"
              onClick={() => actualizarCantidad(producto.id, producto.cantidad + 1)}
            >
              +
            </button>
          </div>
          <strong>${(producto.precio * producto.cantidad).toFixed(2)}</strong>
        </div>
      </div>
      <button
        className="btn btn-sm btn-outline-danger ms-2"
        onClick={() => eliminarProducto(producto.id)}
      >
        ✕
      </button>
    </li>
  )
}

export default CarritoItem