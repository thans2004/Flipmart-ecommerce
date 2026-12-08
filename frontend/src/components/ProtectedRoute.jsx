import { Navigate, Outlet } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
export function ProtectedRoute() { const { user } = useStore(); return user ? <Outlet /> : <Navigate to="/login" replace />; }
export function AdminRoute() { const { user } = useStore(); return user?.role === 'admin' ? <Outlet /> : <Navigate to={user ? '/' : '/login'} replace />; }
