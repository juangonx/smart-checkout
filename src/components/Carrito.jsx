import { useCart } from '../context/CartContext'
import CarritoItem from './CarritoItem'
import CarritoResumen from './CarritoResumen'

function Carrito() {
  const { items, totalArticulos } = useCart()

  return (
    <div className="card shadow-sm rounded-4">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="m-0">Mi Carrito</h3>
          <span className="badge bg-dark fs-6">{totalArticulos} artículos</span>
        </div>

        {items.length === 0 ? (
          <p className="text-muted text-center my-4">Tu carrito está vacío</p>
        ) : (
          <ul className="list-group list-group-flush">
            {items.map((producto) => (
              <CarritoItem key={producto.id} producto={producto} />
            ))}
          </ul>
        )}

        <CarritoResumen />
      </div>
    </div>
  )
}

export default Carrito