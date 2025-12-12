import { Home, Users, Package, UserCog, Tag, Briefcase, Warehouse, LogOut, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SidebarProps {
  currentSection: string;
  onSectionChange: (section: any) => void;
  onLogout: () => void;
}

export function Sidebar({ currentSection, onSectionChange, onLogout }: SidebarProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const menuItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'users', label: 'Usuarios', icon: Users },
    { id: 'products', label: 'Productos', icon: Package },
    { id: 'employees', label: 'Empleados', icon: UserCog },
    { id: 'categories', label: 'Categorías', icon: Tag },
    { id: 'positions', label: 'Cargos', icon: Briefcase },
    { id: 'warehouses', label: 'Bodegas', icon: Warehouse },
    { id: 'auditorias', label: 'Auditorías', icon: FileText },
  ];

  return (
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
          const isActive = currentSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-gray-700 hover:bg-gray-100'
                }
              `}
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
  );
}
