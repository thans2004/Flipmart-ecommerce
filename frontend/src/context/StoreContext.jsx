import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
const StoreContext = createContext(null);
export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('flipmart_user')); } catch { return null; } });
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('flipmart_cart')) || []; } catch { return []; } });
  const [toast, setToast] = useState('');
  useEffect(() => { localStorage.setItem('flipmart_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t); } }, [toast]);
  const login = (data) => { localStorage.setItem('flipmart_token', data.token); localStorage.setItem('flipmart_user', JSON.stringify(data.user)); setUser(data.user); };
  const logout = () => { localStorage.removeItem('flipmart_token'); localStorage.removeItem('flipmart_user'); setUser(null); setCart([]); };
  const addToCart = (product) => { setCart((old) => { const found = old.find((x) => x._id === product._id); return found ? old.map((x) => x._id === product._id ? { ...x, quantity: Math.min(x.quantity + 1, product.stock || 99) } : x) : [...old, { ...product, quantity: 1 }]; }); setToast('Added to your bag'); };
  const changeQty = (id, quantity) => setCart((old) => old.map((x) => x._id === id ? { ...x, quantity } : x).filter((x) => x.quantity > 0));
  const removeFromCart = (id) => setCart((old) => old.filter((x) => x._id !== id));
  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({ user, login, logout, cart, addToCart, changeQty, removeFromCart, clearCart, cartCount, cartTotal, toast, setToast, api }), [user, cart, cartCount, cartTotal, toast]);
  return <StoreContext.Provider value={value}>{children}{toast && <div className="toast">✓ &nbsp;{toast}</div>}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);
