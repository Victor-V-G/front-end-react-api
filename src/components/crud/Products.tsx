import { useState } from 'react';
import { Package, Plus, Pencil, Trash2, X, Search } from 'lucide-react';

interface Product {
  IdProducto: number;
  CodigoDeBarras: string;
  ValorProducto: number;
  StockProducto: number;
  NombreProducto: string;
  FechaDeRegistroProducto?: string;
  MarcaProducto: string;
  FechaDeVencimiento: string;
  CategoriaProducto?: number | null;
  Bodegas?: number | null;
}

export function Products() {
  // ============================================================
  // DATOS DE EJEMPLO - Reemplazar con llamada a tu API Django
  // ============================================================
  const [products, setProducts] = useState<Product[]>([
    { 
      IdProducto: 1, 
      CodigoDeBarras: '7891234567890', 
      ValorProducto: 15000, 
      StockProducto: 45, 
      NombreProducto: 'Laptop Dell XPS 15',
      MarcaProducto: 'Dell',
      FechaDeVencimiento: '2025-12-31',
      CategoriaProducto: 1,
      Bodegas: 1
    },
    { 
      IdProducto: 2, 
      CodigoDeBarras: '7891234567891', 
      ValorProducto: 3500, 
      StockProducto: 8, 
      NombreProducto: 'Mouse Logitech',
      MarcaProducto: 'Logitech',
      FechaDeVencimiento: '2026-06-30',
      CategoriaProducto: 2,
      Bodegas: 1
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    CodigoDeBarras: '',
    ValorProducto: 1000,
    StockProducto: 1,
    NombreProducto: '',
    MarcaProducto: '',
    FechaDeVencimiento: '',
    CategoriaProducto: null as number | null,
    Bodegas: null as number | null
  });

  const filteredProducts = products.filter(product =>
    product.NombreProducto.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.CodigoDeBarras.includes(searchTerm)
  );

  // ============================================================
  // FUNCIÓN: handleSubmit
  // ============================================================
  // TODO: Reemplazar con llamada POST/PUT a tu API Django
  // ============================================================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingProduct) {
      setProducts(products.map(product => 
        product.IdProducto === editingProduct.IdProducto ? { ...formData, IdProducto: product.IdProducto } : product
      ));
    } else {
      setProducts([...products, { ...formData, IdProducto: Date.now() }]);
    }
    
    closeModal();
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      CodigoDeBarras: product.CodigoDeBarras,
      ValorProducto: product.ValorProducto,
      StockProducto: product.StockProducto,
      NombreProducto: product.NombreProducto,
      MarcaProducto: product.MarcaProducto,
      FechaDeVencimiento: product.FechaDeVencimiento,
      CategoriaProducto: product.CategoriaProducto || null,
      Bodegas: product.Bodegas || null
    });
    setIsModalOpen(true);
  };

  // ============================================================
  // FUNCIÓN: handleDelete
  // ============================================================
  // TODO: Reemplazar con llamada DELETE a tu API Django
  // ============================================================
  const handleDelete = async (id: number) => {
    if (confirm('¿Está seguro de eliminar este producto?')) {
      setProducts(products.filter(product => product.IdProducto !== id));
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData({
      CodigoDeBarras: '',
      ValorProducto: 1000,
      StockProducto: 1,
      NombreProducto: '',
      MarcaProducto: '',
      FechaDeVencimiento: '',
      CategoriaProducto: null,
      Bodegas: null
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Package className="size-8 text-green-600" />
          <h2>Gestión de Productos</h2>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="size-5" />
          Nuevo Producto
        </button>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search className="size-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar productos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-gray-700">Código Barras</th>
              <th className="text-left py-3 px-4 text-gray-700">Producto</th>
              <th className="text-left py-3 px-4 text-gray-700">Marca</th>
              <th className="text-left py-3 px-4 text-gray-700">Valor</th>
              <th className="text-left py-3 px-4 text-gray-700">Stock</th>
              <th className="text-left py-3 px-4 text-gray-700">Vencimiento</th>
              <th className="text-right py-3 px-4 text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.IdProducto} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-600">{product.CodigoDeBarras}</td>
                <td className="py-3 px-4">{product.NombreProducto}</td>
                <td className="py-3 px-4 text-gray-600">{product.MarcaProducto}</td>
                <td className="py-3 px-4">${product.ValorProducto.toLocaleString()}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded text-sm ${
                    product.StockProducto > 20 
                      ? 'bg-green-100 text-green-800' 
                      : product.StockProducto > 10
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.StockProducto} unidades
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600">{product.FechaDeVencimiento}</td>
                <td className="py-3 px-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.IdProducto)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h3>{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X className="size-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">
                    Código de Barras <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.CodigoDeBarras}
                    onChange={(e) => setFormData({ ...formData, CodigoDeBarras: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    maxLength={100}
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Nombre del Producto <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.NombreProducto}
                    onChange={(e) => setFormData({ ...formData, NombreProducto: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    minLength={5}
                    maxLength={60}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">
                    Marca <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.MarcaProducto}
                    onChange={(e) => setFormData({ ...formData, MarcaProducto: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    minLength={4}
                    maxLength={55}
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Valor (mín. $1000) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.ValorProducto}
                    onChange={(e) => setFormData({ ...formData, ValorProducto: Number(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    min={1000}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">
                    Stock (mín. 1) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.StockProducto}
                    onChange={(e) => setFormData({ ...formData, StockProducto: Number(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    min={1}
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Fecha de Vencimiento <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.FechaDeVencimiento}
                    onChange={(e) => setFormData({ ...formData, FechaDeVencimiento: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">
                    Categoría (ID)
                  </label>
                  <input
                    type="number"
                    value={formData.CategoriaProducto || ''}
                    onChange={(e) => setFormData({ ...formData, CategoriaProducto: e.target.value ? Number(e.target.value) : null })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Opcional"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Bodega (ID)
                  </label>
                  <input
                    type="number"
                    value={formData.Bodegas || ''}
                    onChange={(e) => setFormData({ ...formData, Bodegas: e.target.value ? Number(e.target.value) : null })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Opcional"
                  />
                </div>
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
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  {editingProduct ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}