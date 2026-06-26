import { useState } from 'react'
import { HashRouter as BrowserRouter, Routes, Route } from 'react-router-dom'
import productos from './data/productos'
import ProductCard from './components/ProductCard'
import Carrito from './components/Carrito'
import CategorySection from './components/CategorySection'
import CartSidebar from './components/CartSidebar'
import Contacto from './components/Contacto'
import Navbar from './components/Navbar'
import Buscador from './components/Buscador'
import Checkout from './components/Checkout'
import { useCart } from './context/CartContext'
import './App.css'

function Inicio() {
  const { agregarProducto } = useCart()

  return (
    <div className="container-fluid mt-4">
      <h1 className="mb-4 text-center">MI TIENDA</h1>
      <div className="row">
        <div className="col-lg-8">
          <div className="row">
            {productos.map((producto) => (
              <div
                className="col-md-6 col-xl-4 mb-4 d-flex justify-content-center"
                key={producto.id}
              >
                <ProductCard product={producto} onAdd={agregarProducto} />
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-4">
          <Carrito />
        </div>
      </div>
    </div>
  )
}

function Catalogo() {
  const categorias = ['Electrónica', 'Ropa', 'Hogar', 'Deportes']
  const { agregarProducto } = useCart()
  const [busqueda, setBusqueda] = useState('')

  const termino = busqueda.trim().toLowerCase()
  const filtrados = termino
    ? productos.filter(
        (p) =>
          p.nombre.toLowerCase().includes(termino) ||
          p.categoria.toLowerCase().includes(termino)
      )
    : productos

  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">Catálogo de Productos</h1>
      <div className="row">
        <div className="col-lg-8">
          <Buscador valor={busqueda} onBuscar={setBusqueda} />
          {filtrados.length === 0 ? (
            <p className="text-muted text-center my-5">
              No se encontraron productos para "{busqueda}".
            </p>
          ) : (
            categorias.map((categoria) => {
              const items = filtrados.filter((p) => p.categoria === categoria)
              if (items.length === 0) return null
              return (
                <CategorySection
                  key={categoria}
                  title={categoria}
                  products={items}
                  onAdd={agregarProducto}
                />
              )
            })
          )}
        </div>
        <div className="col-lg-4">
          <CartSidebar />
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App