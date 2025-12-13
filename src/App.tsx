import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Login } from './components/Login';
import { UserLayout } from './components/UserLayout';
import { AdminLayout } from './components/AdminLayout';
import { AdminHome } from './components/AdminHome';
import { UserHome } from './components/UserHome';
import { ProtectedRoute } from './context/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import { Products } from './components/crud/Products';
import { Employees } from './components/crud/Employees';
import { Categories } from './components/crud/Categories';
import { Positions } from './components/crud/Positions';
import { Warehouses } from './components/crud/Warehouses';
import { Users } from './components/crud/Users';
import { Auditorias } from './components/crud/Auditorias';

function AppRoutes() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/login', { replace: true });
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">Cargando...</div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      {/* Admin routes */}
      <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="inicio" replace />} />
        <Route path="inicio" element={<AdminHome />} />
        <Route path="productos" element={<Products />} />
        <Route path="empleados" element={<Employees />} />
        <Route path="categorias" element={<Categories />} />
        <Route path="cargos" element={<Positions />} />
        <Route path="bodegas" element={<Warehouses />} />
        <Route path="usuarios" element={<Users />} />
        <Route path="auditorias" element={<Auditorias />} />
      </Route>
      
      {/* User routes */}
      <Route path="/home" element={<ProtectedRoute requiredRole="user"><UserLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="inicio" replace />} />
        <Route path="inicio" element={<UserHome />} />
        <Route path="productos" element={<Products />} />
        <Route path="empleados" element={<Employees />} />
        <Route path="categorias" element={<Categories />} />
        <Route path="cargos" element={<Positions />} />
        <Route path="bodegas" element={<Warehouses />} />
        <Route path="usuarios" element={<Users />} />
        <Route path="auditorias" element={<Auditorias />} />
      </Route>
      
      {/* Always redirect root to login */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      {/* Catch all undefined routes -> send to login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Router>
        <AppRoutes />
      </Router>
    </div>
  );
}
