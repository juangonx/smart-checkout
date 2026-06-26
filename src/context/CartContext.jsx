import { createContext, useContext, useReducer, useEffect } from 'react'

const IVA_RATE = 0.16 // 16% (cámbialo a 0.19 si tu región lo pide)
const STORAGE_KEY = 'smart-checkout-cart'

const initialState = { items: [] }

function cartReducer(state, action) {
  switch (action.type) {
    case 'AGREGAR': {
      const p = action.payload
      const existe = state.items.find((i) => i.id === p.id)
      if (existe) {
        return {
          items: state.items.map((i) =>
            i.id === p.id ? { ...i, cantidad: i.cantidad + 1 } : i
          ),
        }
      }
      return {
        items: [
          ...state.items,
          {
            id: p.id,
            nombre: p.nombre,
            variant: p.variant,
            precio: p.precio,
            imagen: p.imagen,
            cantidad: 1,
          },
        ],
      }
    }
    case 'ELIMINAR':
      return { items: state.items.filter((i) => i.id !== action.payload) }
    case 'ACTUALIZAR': {
      const { id, cantidad } = action.payload
      if (cantidad <= 0) {
        return { items: state.items.filter((i) => i.id !== id) }
      }
      return {
        items: state.items.map((i) =>
          i.id === id ? { ...i, cantidad } : i
        ),
      }
    }
    case 'LIMPIAR':
      return { items: [] }
    default:
      return state
  }
}

// Recupera la sesión previa desde LocalStorage al cargar (2.3)
function init(initial) {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY)
    if (guardado) return { items: JSON.parse(guardado) }
  } catch (e) {
    console.error('Error al leer LocalStorage:', e)
  }
  return initial
}

const CartContext = createContext()

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, init)

  // Guarda en LocalStorage cada vez que el carrito cambia (2.3)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
  }, [state.items])

  const agregarProducto = (producto) =>
    dispatch({ type: 'AGREGAR', payload: producto })
  const eliminarProducto = (id) =>
    dispatch({ type: 'ELIMINAR', payload: id })
  const actualizarCantidad = (id, cantidad) =>
    dispatch({ type: 'ACTUALIZAR', payload: { id, cantidad } })
  const limpiarCarrito = () => dispatch({ type: 'LIMPIAR' })

  // Cálculos automáticos (2.2)
  const subtotal = state.items.reduce((acc, i) => acc + i.precio * i.cantidad, 0)
  const iva = subtotal * IVA_RATE
  const total = subtotal + iva
  const totalArticulos = state.items.reduce((acc, i) => acc + i.cantidad, 0)

  const value = {
    items: state.items,
    agregarProducto,
    eliminarProducto,
    actualizarCantidad,
    limpiarCarrito,
    subtotal,
    iva,
    total,
    totalArticulos,
    ivaRate: IVA_RATE,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}