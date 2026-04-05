import { createContext, useContext, useReducer } from 'react'
import { Alert } from 'react-native'

const CartContext = createContext()

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.payload.id)
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }
      }
      return {
        ...state,
        restaurantId: state.items.length === 0 ? action.payload.restaurantId : state.restaurantId,
        restaurantName: state.items.length === 0 ? action.payload.restaurantName : state.restaurantName,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      }
    }
    case 'REMOVE_ITEM': {
      const existing = state.items.find(i => i.id === action.payload)
      if (existing && existing.quantity > 1) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload ? { ...i, quantity: i.quantity - 1 } : i
          ),
        }
      }
      const filtered = state.items.filter(i => i.id !== action.payload)
      return {
        ...state,
        items: filtered,
        restaurantId: filtered.length === 0 ? null : state.restaurantId,
        restaurantName: filtered.length === 0 ? null : state.restaurantName,
      }
    }
    case 'CLEAR_CART':
      return { items: [], restaurantId: null, restaurantName: null, activeOrder: state.activeOrder }
    case 'SET_ORDER':
      return { ...state, activeOrder: action.payload }
    case 'CLEAR_ORDER':
      return { ...state, activeOrder: null }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    restaurantId: null,
    restaurantName: null,
    activeOrder: null,
  })

  const addItem = (item, restaurantId, restaurantName) => {
    if (state.restaurantId && state.restaurantId !== restaurantId && state.items.length > 0) {
      Alert.alert(
        'Changer de restaurant ?',
        `Votre panier contient des articles de ${state.restaurantName}. Voulez-vous le vider et commander chez ${restaurantName} ?`,
        [
          { text: 'Non', style: 'cancel' },
          {
            text: 'Oui',
            onPress: () => {
              dispatch({ type: 'CLEAR_CART' })
              dispatch({ type: 'ADD_ITEM', payload: { ...item, restaurantId, restaurantName } })
            },
          },
        ]
      )
      return
    }
    dispatch({ type: 'ADD_ITEM', payload: { ...item, restaurantId, restaurantName } })
  }

  const removeItem = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id })
  const clearCart = () => dispatch({ type: 'CLEAR_CART' })
  const setOrder = (order) => dispatch({ type: 'SET_ORDER', payload: order })
  const clearOrder = () => dispatch({ type: 'CLEAR_ORDER' })

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{
      ...state, addItem, removeItem, clearCart, setOrder, clearOrder, totalItems, totalPrice,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
