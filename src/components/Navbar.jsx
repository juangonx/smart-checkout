import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-4 mb-4">
      <span className="navbar-brand">Mi Tienda</span>
      <div className="navbar-nav">
        <Link className="nav-link" to="/">Inicio</Link>
        <Link className="nav-link" to="/catalogo">Catálogo</Link>
        <Link className="nav-link" to="/contacto">Contacto</Link>
      </div>
    </nav>
  )
}

export default Navbar