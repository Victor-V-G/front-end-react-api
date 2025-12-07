import { useState } from 'react';
import { Warehouse, Plus, Pencil, Trash2, X, Search, MapPin } from 'lucide-react';

interface WarehouseData {
  IdBodega: number;
  NombreBodega: string;
  UbicacionBodega: string;
  EstadoBodega: 'Activa' | 'Inactiva' | 'En Mantenimiento';
  ObservacionesBodega: string;
}

export function Warehouses() {
  // ============================================================
  // DATOS DE EJEMPLO - Reemplazar con llamada a tu API Django
  // ============================================================
  const [warehouses, setWarehouses] = useState<WarehouseData[]>([
    { 
      IdBodega: 1, 
      NombreBodega: 'Bodega Central', 
      UbicacionBodega: 'Av Principal 123', 
      EstadoBodega: 'Activa',
      ObservacionesBodega: 'Bodega principal con mayor capacidad de almacenamiento y control'
    },
    { 
      IdBodega: 2, 
      NombreBodega: 'Bodega Norte', 
      UbicacionBodega: 'Zona Industrial Norte', 
      EstadoBodega: 'Activa',
      ObservacionesBodega: 'Especializada en productos electrónicos y tecnológicos'
    },
    { 
      IdBodega: 3, 
      NombreBodega: 'Bodega Sur', 
      UbicacionBodega: 'Parque Industrial Sur', 
      EstadoBodega: 'En Mantenimiento',
      ObservacionesBodega: 'Temporalmente cerrada por mantenimiento preventivo de infraestructura'
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState<WarehouseData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    NombreBodega: '',
    UbicacionBodega: '',
    EstadoBodega: 'Activa' as 'Activa' | 'Inactiva' | 'En Mantenimiento',
    ObservacionesBodega: ''
  });

  const filteredWarehouses = warehouses.filter(warehouse =>
    warehouse.NombreBodega.toLowerCase().includes(searchTerm.toLowerCase()) ||
    warehouse.UbicacionBodega.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ============================================================
  // FUNCIÓN: handleSubmit
  // ============================================================
  // TODO: Reemplazar con llamada POST/PUT a tu API Django
  // ============================================================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingWarehouse) {
      setWarehouses(warehouses.map(warehouse => 
        warehouse.IdBodega === editingWarehouse.IdBodega 
          ? { ...formData, IdBodega: warehouse.IdBodega } 
          : warehouse
      ));
    } else {
      setWarehouses([...warehouses, { ...formData, IdBodega: Date.now() }]);
    }
    
    closeModal();
  };

  const handleEdit = (warehouse: WarehouseData) => {
    setEditingWarehouse(warehouse);
    setFormData({
      NombreBodega: warehouse.NombreBodega,
      UbicacionBodega: warehouse.UbicacionBodega,
      EstadoBodega: warehouse.EstadoBodega,
      ObservacionesBodega: warehouse.ObservacionesBodega
    });
    setIsModalOpen(true);
  };

  // ============================================================
  // FUNCIÓN: handleDelete
  // ============================================================
  // TODO: Reemplazar con llamada DELETE a tu API Django
  // ============================================================
  const handleDelete = async (id: number) => {
    if (confirm('¿Está seguro de eliminar esta bodega?')) {
      setWarehouses(warehouses.filter(warehouse => warehouse.IdBodega !== id));
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingWarehouse(null);
    setFormData({
      NombreBodega: '',
      UbicacionBodega: '',
      EstadoBodega: 'Activa',
      ObservacionesBodega: ''
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Warehouse className="size-8 text-indigo-600" />
          <h2>Gestión de Bodegas</h2>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="size-5" />
          Nueva Bodega
        </button>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search className="size-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar bodegas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredWarehouses.map((warehouse) => (
          <div key={warehouse.IdBodega} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-indigo-100 p-3 rounded-lg">
                  <Warehouse className="size-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-gray-800">{warehouse.NombreBodega}</h3>
                  <div className="flex items-center gap-1 text-gray-600 mt-1">
                    <MapPin className="size-4" />
                    <span className="text-sm">{warehouse.UbicacionBodega}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(warehouse)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Pencil className="size-4" />
                </button>
                <button
                  onClick={() => handleDelete(warehouse.IdBodega)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                <span className="text-gray-600">Estado:</span>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  warehouse.EstadoBodega === 'Activa' 
                    ? 'bg-green-100 text-green-800' 
                    : warehouse.EstadoBodega === 'En Mantenimiento'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {warehouse.EstadoBodega}
                </span>
              </div>

              {warehouse.ObservacionesBodega && (
                <div className="pt-2">
                  <p className="text-gray-600 text-sm">Observaciones:</p>
                  <p className="text-gray-500 text-sm mt-1">{warehouse.ObservacionesBodega}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3>{editingWarehouse ? 'Editar Bodega' : 'Nueva Bodega'}</h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X className="size-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  Nombre de la Bodega <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.NombreBodega}
                  onChange={(e) => setFormData({ ...formData, NombreBodega: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  minLength={5}
                  maxLength={20}
                  pattern="^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9 ]+$"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Sin caracteres especiales (mín. 5, máx. 20)</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Ubicación <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.UbicacionBodega}
                  onChange={(e) => setFormData({ ...formData, UbicacionBodega: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  minLength={5}
                  maxLength={30}
                  pattern="^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9 ]+$"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Sin caracteres especiales (mín. 5, máx. 30)</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Estado de la Bodega <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.EstadoBodega}
                  onChange={(e) => setFormData({ ...formData, EstadoBodega: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                >
                  <option value="Activa">Activa</option>
                  <option value="Inactiva">Inactiva</option>
                  <option value="En Mantenimiento">En Mantenimiento</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Observaciones <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.ObservacionesBodega}
                  onChange={(e) => setFormData({ ...formData, ObservacionesBodega: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  rows={3}
                  minLength={10}
                  maxLength={500}
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Mínimo 10 caracteres, sin caracteres especiales</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  {editingWarehouse ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}