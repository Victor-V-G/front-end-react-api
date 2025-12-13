import { Home } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function UserHome() {
  const { user } = useAuth();

  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <div className="flex items-center gap-3 mb-6">
        <Home className="size-8 text-blue-600" />
        <h2 className="text-2xl font-bold">Bienvenido</h2>
      </div>
      <p className="text-gray-600 mb-8">
        Hola {user?.username}, tienes acceso a las siguientes secciones: Productos, Categorías y Bodegas.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border border-green-200">
          <h3 className="text-green-800 mb-2 font-semibold">Productos</h3>
          <p className="text-green-600">Ver y gestionar productos disponibles</p>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border border-orange-200">
          <h3 className="text-orange-800 mb-2 font-semibold">Categorías</h3>
          <p className="text-orange-600">Explorar categorías de productos</p>
        </div>
        
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-lg border border-indigo-200">
          <h3 className="text-indigo-800 mb-2 font-semibold">Bodegas</h3>
          <p className="text-indigo-600">Consultar disponibilidad en bodegas</p>
        </div>
      </div>
    </div>
  );
}
