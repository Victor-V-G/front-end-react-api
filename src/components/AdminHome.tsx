import { Home } from 'lucide-react';

export function AdminHome() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <div className="flex items-center gap-3 mb-6">
        <Home className="size-8 text-blue-600" />
        <h2 className="text-2xl font-bold">Panel de Control Admin</h2>
      </div>
      <p className="text-gray-600 mb-8">
        Bienvenido al Sistema de Gestión de Inventario de Bodegas. Tienes acceso a todas las secciones.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
          <h3 className="text-blue-800 mb-2 font-semibold">Usuarios</h3>
          <p className="text-blue-600">Gestione los usuarios del sistema</p>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border border-green-200">
          <h3 className="text-green-800 mb-2 font-semibold">Productos</h3>
          <p className="text-green-600">Administre el catálogo de productos</p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200">
          <h3 className="text-purple-800 mb-2 font-semibold">Empleados</h3>
          <p className="text-purple-600">Control de empleados y personal</p>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border border-orange-200">
          <h3 className="text-orange-800 mb-2 font-semibold">Categorías</h3>
          <p className="text-orange-600">Organice productos por categorías</p>
        </div>
        
        <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-lg border border-pink-200">
          <h3 className="text-pink-800 mb-2 font-semibold">Cargos</h3>
          <p className="text-pink-600">Defina roles y cargos</p>
        </div>
        
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-lg border border-indigo-200">
          <h3 className="text-indigo-800 mb-2 font-semibold">Bodegas</h3>
          <p className="text-indigo-600">Administre sus bodegas</p>
        </div>
      </div>
    </div>
  );
}
