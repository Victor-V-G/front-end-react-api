import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './components/Login';
import { AdminHome } from './components/AdminHome';
import { UserHome } from './components/UserHome';
import { ProtectedRoute } from './context/ProtectedRoute';
import { useAuth } from './context/AuthContext';

function AppRoutes() {
  const { isAuthenticated, isLoading } = useAuth();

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
      
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminHome />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/home"
        element={
          <ProtectedRoute requiredRole="user">
            <UserHome />
          </ProtectedRoute>
        }
      />
      
      {/* Redirect root to login or appropriate home */}
      <Route
        path="/"
        element={
          isAuthenticated ? <Navigate to="/admin" replace /> : <Navigate to="/login" replace />
        }
      />
      
      {/* Catch all undefined routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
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
