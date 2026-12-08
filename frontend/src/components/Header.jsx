import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, UserRound, Menu, X, ChevronDown, LogOut, LayoutDashboard } from 'lucide-react';
import { useStore } from '../context/StoreContext';
export default function Header() {
  const { user, logout, cartCount } = useStore(); const [search, setSearch] = useState(''); const [open, setOpen] = useState(false); const navigate = useNavigate();
  const submit = (e) => { e.preventDefault(); navigate(`/shop?search=${encodeURIComponent(search)}`); setOpen(false); };
  return <>
    <div className="top-strip"><div className="container top-inner"><span>Free shipping on orders over ₹1,999</span><div><span>Help & Support</span><span> • </span><span>India / INR</span></div></div></div>
    <header className="site-header"><div className="container header-main">
      <button className="icon-btn mobile-menu" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      <Link to="/" className="brand">flip<span>mart</span><i>.</i></Link>
      <form className="searchbar" onSubmit={submit}><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search for products, brands and more..." /><button type="submit">Search</button></form>
      <div className="header-actions"><div className="account-wrap"><Link to={user ? '/account' : '/login'} className="header-action"><UserRound /><span>{user ? user.name.split(' ')[0] : 'Account'}</span><ChevronDown size={13} /></Link>{user && <div className="account-menu"><Link to="/account">My orders</Link>{user.role === 'admin' && <Link to="/admin"><LayoutDashboard size={15} /> Admin dashboard</Link>}<button onClick={() => { logout(); navigate('/'); }}> <LogOut size={15} /> Sign out</button></div>}</div>
        <Link to="/cart" className="header-action cart-action"><span className="bag-icon"><ShoppingBag /><b>{cartCount}</b></span><span>Bag</span></Link></div>
    </div><nav className={`nav-bar ${open ? 'nav-open' : ''}`}><div className="container nav-inner"><NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink><NavLink to="/shop" onClick={() => setOpen(false)}>Shop all</NavLink>{['Clothing', 'Electronics', 'Shoes', 'Watches', 'Health & Beauty', 'Accessories', 'Home & Living'].map(c => <Link key={c} to={`/shop?category=${encodeURIComponent(c)}`} onClick={() => setOpen(false)}>{c}</Link>)}<Link className="nav-sale" to="/shop?sort=priceLow">Deals of the day ✦</Link></div></nav></header>
  </>;
}
