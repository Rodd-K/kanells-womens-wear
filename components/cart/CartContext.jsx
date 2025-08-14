'use client';
import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const CartContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return action.payload || { items: [] };
    case 'ADD': {
      const idx = state.items.findIndex(i => i.id === action.item.id);
      const items = [...state.items];
      if (idx > -1) items[idx] = { ...items[idx], qty: items[idx].qty + 1 };
      else items.push({ ...action.item, qty: 1 });
      return { items };
    }
    case 'REMOVE': {
      const items = state.items.filter(i => i.id !== action.id);
      return { items };
    }
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('cart') : null;
    if (saved) dispatch({ type: 'INIT', payload: JSON.parse(saved) });
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => ({
    items: state.items,
    count: state.items.reduce((a, b) => a + b.qty, 0),
    total: state.items.reduce((a, b) => a + b.qty * b.price, 0),
    addToCart: (item) => dispatch({ type: 'ADD', item }),
    removeFromCart: (id) => dispatch({ type: 'REMOVE', id }),
  }), [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
