import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Checkout() {
  const { items, subtotal, iva, total, ivaRate, limpiarCarrito } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ nombre: '', email: '', tarjeta: '' })
  const [errores, setErrores] = useState({})
  const [pagado, setPagado] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validar() {
    const err = {}
    if (form.nombre.trim().length < 3)
      err.nombre = 'El nombre debe tener al menos 3 caracteres.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = 'Ingresa un correo válido.'
    if (!/^\d{16}$/.test(form.tarjeta.replace(/\s/g, '')))
      err.tarjeta = 'La tarjeta debe tener 16 dígitos.'
    setErrores(err)
    return Object.keys(err).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (items.length === 0) return
    if (validar()) {
      setPagado(true)
      limpiarCarrito()
    }
  }

  if (pagado) {
    return (
      <div className="container py-5 text-center">
        <h2 className="text-success">✓ ¡Pago procesado!</h2>
        <p className="text-muted">Gracias por tu compra, {form.nombre}.</p>
        <button className="btn btn-dark mt-3" onClick={() => navigate('/')}>
          Volver al inicio
        </button>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Finalizar Compra</h1>
      {items.length === 0 ? (
        <p className="text-muted text-center">Tu carrito está vacío.</p>
      ) : (
        <div className="row g-4">
          <div className="col-lg-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="card shadow-sm rounded-4 p-4"
            >
              <div className="mb-3">
                <label className="form-label">Nombre completo</label>
                <input
                  type="text"
                  name="nombre"
                  className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                  value={form.nombre}
                  onChange={handleChange}
                />
                {errores.nombre && (
                  <div className="invalid-feedback">{errores.nombre}</div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label">Correo electrónico</label>
                <input
                  type="email"
                  name="email"
                  className={`form-control ${errores.email ? 'is-invalid' : ''}`}
                  value={form.email}
                  onChange={handleChange}
                />
                {errores.email && (
                  <div className="invalid-feedback">{errores.email}</div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label">Número de tarjeta</label>
                <input
                  type="text"
                  name="tarjeta"
                  inputMode="numeric"
                  placeholder="1234 5678 9012 3456"
                  className={`form-control ${errores.tarjeta ? 'is-invalid' : ''}`}
                  value={form.tarjeta}
                  onChange={handleChange}
                />
                {errores.tarjeta && (
                  <div className="invalid-feedback">{errores.tarjeta}</div>
                )}
              </div>
              <button type="submit" className="btn btn-dark w-100 py-3">
                Pagar ${total.toFixed(2)} MXN
              </button>
            </form>
          </div>
          <div className="col-lg-5">
            <div className="card shadow-sm rounded-4 p-4">
              <h5 className="mb-3">Resumen</h5>
              <div className="d-flex justify-content-between">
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
                <span>${total.toFixed(2)} MXN</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Checkout