import { useState } from 'react';
import { Tag, Plus, Pencil, Trash2, X, Search } from 'lucide-react';

interface Category {
  IdCategoriaProducto: number;
  NombreCategoria: string;
  Descripcion: string;
  Estado: 'Activo' | 'Pausado';
  Observaciones: string;
}

export function Categories() {
  // ============================================================
  // DATOS DE EJEMPLO - Reemplazar con llamada a tu API Django
  // ============================================================
  const [categories, setCategories] = useState<Category[]>([
    { 
      IdCategoriaProducto: 1, 
      NombreCategoria: 'Electrónica', 
      Descripcion: 'Productos electrónicos y tecnológicos de última generación', 
      Estado: 'Activo',
      Observaciones: 'Categoría principal con alta rotación de productos'
    },
    { 
      IdCategoriaProducto: 2, 
      NombreCategoria: 'Accesorios', 
      Descripcion: 'Accesorios y complementos diversos para equipos', 
      Estado: 'Activo',
      Observaciones: 'Incluye cables, adaptadores y periféricos'
    },
    { 
      IdCategoriaProducto: 3, 
      NombreCategoria: 'Herramientas', 
      Descripcion: 'Herramientas manuales y eléctricas para trabajo', 
      Estado: 'Pausado',
      Observaciones: 'Temporalmente pausada por inventario'
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    NombreCategoria: '',
    Descripcion: '',
    Estado: 'Activo' as 'Activo' | 'Pausado',
    Observaciones: ''
  });

  const filteredCategories = categories.filter(category =>
    category.NombreCategoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.Descripcion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ============================================================
  // FUNCIÓN: handleSubmit
  // ============================================================
  // TODO: Reemplazar con llamada POST/PUT a tu API Django
  // ============================================================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingCategory) {
      setCategories(categories.map(category => 
        category.IdCategoriaProducto === editingCategory.IdCategoriaProducto 
          ? { ...formData, IdCategoriaProducto: category.IdCategoriaProducto } 
          : category
      ));
    } else {
      setCategories([...categories, { ...formData, IdCategoriaProducto: Date.now() }]);
    }
    
    closeModal();
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      NombreCategoria: category.NombreCategoria,
      Descripcion: category.Descripcion,
      Estado: category.Estado,
      Observaciones: category.Observaciones
    });
    setIsModalOpen(true);
  };

  // ============================================================
  // FUNCIÓN: handleDelete
  // ============================================================
  // TODO: Reemplazar con llamada DELETE a tu API Django
  // ============================================================
  const handleDelete = async (id: number) => {
    if (confirm('¿Está seguro de eliminar esta categoría?')) {
      setCategories(categories.filter(category => category.IdCategoriaProducto !== id));
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setFormData({
      NombreCategoria: '',
      Descripcion: '',
      Estado: 'Activo',
      Observaciones: ''
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Tag className="size-8 text-orange-600" />
          <h2>Gestión de Categorías</h2>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
        >
          <Plus className="size-5" />
          Nueva Categoría
        </button>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search className="size-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar categorías..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <div key={category.IdCategoriaProducto} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="bg-orange-100 p-3 rounded-lg">
                <Tag className="size-6 text-orange-600" />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(category)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Pencil className="size-4" />
                </button>
                <button
                  onClick={() => handleDelete(category.IdCategoriaProducto)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
            
            <h3 className="text-gray-800 mb-2">{category.NombreCategoria}</h3>
            <p className="text-gray-600 mb-3 text-sm">{category.Descripcion}</p>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <span className="text-gray-600 text-sm">Estado:</span>
                <span className={`px-2 py-1 rounded text-sm ${
                  category.Estado === 'Activo' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {category.Estado}
                </span>
              </div>
              
              {category.Observaciones && (
                <div className="pt-2">
                  <p className="text-gray-600 text-sm">Observaciones:</p>
                  <p className="text-gray-500 text-xs mt-1">{category.Observaciones}</p>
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
              <h3>{editingCategory ? 'Editar Categoría' : 'Nueva Categoría'}</h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X className="size-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  Nombre de la Categoría <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.NombreCategoria}
                  onChange={(e) => setFormData({ ...formData, NombreCategoria: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  minLength={3}
                  maxLength={20}
                  pattern="^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9 ]+$"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Sin caracteres especiales (mín. 3, máx. 20)</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Descripción <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.Descripcion}
                  onChange={(e) => setFormData({ ...formData, Descripcion: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                  rows={3}
                  minLength={10}
                  maxLength={500}
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Mínimo 10 caracteres, sin caracteres especiales</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Estado <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.Estado}
                  onChange={(e) => setFormData({ ...formData, Estado: e.target.value as 'Activo' | 'Pausado' })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Activo">Activo</option>
                  <option value="Pausado">Pausado</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Observaciones <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.Observaciones}
                  onChange={(e) => setFormData({ ...formData, Observaciones: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                  rows={3}
                  minLength={10}
                  maxLength={500}
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Mínimo 10 caracteres</p>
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
                  className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                >
                  {editingCategory ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}