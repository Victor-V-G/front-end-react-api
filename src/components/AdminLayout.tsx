import { useState } from 'react';
import { Home, Users, Package, UserCog, Tag, Briefcase, Warehouse, LogOut, FileText, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

export function AdminLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { id: 'inicio', label: 'Inicio', path: '/admin/inicio', icon: Home },
    { id: 'usuarios', label: 'Usuarios', path: '/admin/usuarios', icon: Users },
    { id: 'productos', label: 'Productos', path: '/admin/productos', icon: Package },
    { id: 'empleados', label: 'Empleados', path: '/admin/empleados', icon: UserCog },
    { id: 'categorias', label: 'Categorías', path: '/admin/categorias', icon: Tag },
    { id: 'cargos', label: 'Cargos', path: '/admin/cargos', icon: Briefcase },
    { id: 'bodegas', label: 'Bodegas', path: '/admin/bodegas', icon: Warehouse },
    { id: 'auditorias', label: 'Auditorías', path: '/admin/auditorias', icon: FileText },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white p-2 rounded-lg shadow-lg"
      >
        {isMobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>

      {/* Sidebar */}
      <div
        className={`
        fixed lg:static inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}
      >
        <div className="w-64 bg-white h-full shadow-xl flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <Warehouse className="size-8 text-blue-600" />
              <h2 className="text-blue-600 font-bold">InventarioPro</h2>
            </div>
            <p className="text-gray-600 text-sm">Sistema de Gestión</p>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.path);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <Icon className="size-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors duration-200"
            >
              <LogOut className="size-5" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}