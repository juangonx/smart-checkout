import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function CartSidebar() {
  const {
    items,
    subtotal,
    iva,
    total,
    ivaRate,
    actualizarCantidad,
    eliminarProducto,
    totalArticulos,
  } = useCart()

  return (
    <div className="border p-3 rounded">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="m-0">Mi carrito</h3>
        <span className="badge bg-dark">{totalArticulos} artículos</span>
      </div>

      {items.length === 0 ? (
        <p className="text-muted text-center my-3">Carrito vacío</p>
      ) : (
        <>
          {items.map((item) => (
            <div
              key={item.id}
              className="d-flex align-items-center mb-2 pb-2 border-bottom"
            >
              <img
                src={item.imagen}
                alt={item.nombre}
                width="50"
                height="50"
                className="rounded me-2"
                style={{ objectFit: 'contain' }}
              />
              <div className="flex-grow-1">
                <h6 className="mb-0">{item.nombre}</h6>
                <small className="text-muted">Precio: ${item.precio}</small>
                <div className="d-flex justify-content-between align-items-center mt-1">
                  <div className="btn-group btn-group-sm" role="group">
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}
                    >
                      −
                    </button>
                    <span className="btn btn-light disabled">{item.cantidad}</span>
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}
                    >
                      +
                    </button>
                  </div>
                  <strong>${(item.precio * item.cantidad).toFixed(2)}</strong>
                </div>
              </div>
              <button
                className="btn btn-sm btn-outline-danger ms-2"
                onClick={() => eliminarProducto(item.id)}
              >
                ✕
              </button>
            </div>
          ))}

          <div className="d-flex justify-content-between mt-3">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="d-flex justify-content-between">
            <span>IVA ({(ivaRate * 100).toFixed(0)}%):</span>
            <span>${iva.toFixed(2)}</span>
          </div>
          <hr />
          <div className="d-flex justify-content-between fw-bold fs-5">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <Link to="/checkout" className="btn btn-dark w-100 mt-3">
            Procesar Pago
          </Link>
        </>
      )}
    </div>
  )
}

export default CartSidebar