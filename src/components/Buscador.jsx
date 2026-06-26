function Buscador({ valor, onBuscar }) {
  return (
    <div className="mb-4">
      <input
        type="text"
        className="form-control form-control-lg"
        placeholder="Buscar productos..."
        value={valor}
        onChange={(e) => onBuscar(e.target.value)}
      />
    </div>
  )
}

export default Buscador