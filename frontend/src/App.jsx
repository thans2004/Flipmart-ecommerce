import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import Admin from './pages/Admin';
function Layout() { return <><Header /><Routes><Route path="/" element={<Home />} /><Route path="/shop" element={<Shop />} /><Route path="/product/:id" element={<ProductDetails />} /><Route path="/login" element={<Auth />} /><Route path="/register" element={<Auth mode="register" />} /><Route path="/cart" element={<Cart />} /><Route element={<ProtectedRoute />}><Route path="/checkout" element={<Checkout />} /><Route path="/account" element={<Account />} /></Route><Route element={<AdminRoute />}><Route path="/admin" element={<Admin />} /></Route><Route path="*" element={<main className="container page-main empty-state"><h1>Page not found</h1><a href="/" className="btn btn-dark">Go home</a></main>} /></Routes><Footer /></> }
export default function App() { return <StoreProvider><BrowserRouter><Layout /></BrowserRouter></StoreProvider> }
