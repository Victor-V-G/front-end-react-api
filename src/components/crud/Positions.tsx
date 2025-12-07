import { useState } from 'react';
import { Briefcase, Plus, Pencil, Trash2, X, Search } from 'lucide-react';

interface Position {
  IdCargos: number;
  TipoDeCargo: 'Etiquetador' | 'Bodeguero' | 'Ayudante' | 'Despachador';
  EstadoDelCargo: 'Activo' | 'Inactivo';
  DescripcionDelCargo: string;
  SueldoBase: number;
}

export function Positions() {
  // ============================================================
  // DATOS DE EJEMPLO - Reemplazar con llamada a tu API Django
  // ============================================================
  const [positions, setPositions] = useState<Position[]>([
    { 
      IdCargos: 1, 
      TipoDeCargo: 'Bodeguero', 
      EstadoDelCargo: 'Activo',
      DescripcionDelCargo: 'Responsable de la gestión y control del inventario en bodega',
      SueldoBase: 450000
    },
    { 
      IdCargos: 2, 
      TipoDeCargo: 'Despachador', 
      EstadoDelCargo: 'Activo',
      DescripcionDelCargo: 'Encargado de preparar y despachar pedidos a clientes',
      SueldoBase: 380000
    },
    { 
      IdCargos: 3, 
      TipoDeCargo: 'Etiquetador', 
      EstadoDelCargo: 'Activo',
      DescripcionDelCargo: 'Responsable del etiquetado y codificación de productos',
      SueldoBase: 320000
    },
    { 
      IdCargos: 4, 
      TipoDeCargo: 'Ayudante', 
      EstadoDelCargo: 'Inactivo',
      DescripcionDelCargo: 'Apoyo general en tareas de bodega y almacenamiento',
      SueldoBase: 280000
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPosition, setEditingPosition] = useState<Position | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    TipoDeCargo: 'Bodeguero' as 'Etiquetador' | 'Bodeguero' | 'Ayudante' | 'Despachador',
    EstadoDelCargo: 'Activo' as 'Activo' | 'Inactivo',
    DescripcionDelCargo: '',
    SueldoBase: 150000
  });

  const filteredPositions = positions.filter(position =>
    position.TipoDeCargo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    position.DescripcionDelCargo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ============================================================
  // FUNCIÓN: handleSubmit
  // ============================================================
  // TODO: Reemplazar con llamada POST/PUT a tu API Django
  // ============================================================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingPosition) {
      setPositions(positions.map(position => 
        position.IdCargos === editingPosition.IdCargos 
          ? { ...formData, IdCargos: position.IdCargos } 
          : position
      ));
    } else {
      setPositions([...positions, { ...formData, IdCargos: Date.now() }]);
    }
    
    closeModal();
  };

  const handleEdit = (position: Position) => {
    setEditingPosition(position);
    setFormData({
      TipoDeCargo: position.TipoDeCargo,
      EstadoDelCargo: position.EstadoDelCargo,
      DescripcionDelCargo: position.DescripcionDelCargo,
      SueldoBase: position.SueldoBase
    });
    setIsModalOpen(true);
  };

  // ============================================================
  // FUNCIÓN: handleDelete
  // ============================================================
  // TODO: Reemplazar con llamada DELETE a tu API Django
  // ============================================================
  const handleDelete = async (id: number) => {
    if (confirm('¿Está seguro de eliminar este cargo?')) {
      setPositions(positions.filter(position => position.IdCargos !== id));
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPosition(null);
    setFormData({
      TipoDeCargo: 'Bodeguero',
      EstadoDelCargo: 'Activo',
      DescripcionDelCargo: '',
      SueldoBase: 150000
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Briefcase className="size-8 text-pink-600" />
          <h2>Gestión de Cargos</h2>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition-colors"
        >
          <Plus className="size-5" />
          Nuevo Cargo
        </button>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search className="size-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar cargos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-gray-700">Tipo de Cargo</th>
              <th className="text-left py-3 px-4 text-gray-700">Descripción</th>
              <th className="text-left py-3 px-4 text-gray-700">Estado</th>
              <th className="text-left py-3 px-4 text-gray-700">Sueldo Base</th>
              <th className="text-right py-3 px-4 text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredPositions.map((position) => (
              <tr key={position.IdCargos} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">
                  <span className="px-2 py-1 bg-pink-100 text-pink-800 rounded text-sm">
                    {position.TipoDeCargo}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600">{position.DescripcionDelCargo}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded text-sm ${
                    position.EstadoDelCargo === 'Activo' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {position.EstadoDelCargo}
                  </span>
                </td>
                <td className="py-3 px-4">${position.SueldoBase.toLocaleString()}</td>
                <td className="py-3 px-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(position)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(position.IdCargos)}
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
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3>{editingPosition ? 'Editar Cargo' : 'Nuevo Cargo'}</h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X className="size-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  Tipo de Cargo <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.TipoDeCargo}
                  onChange={(e) => setFormData({ ...formData, TipoDeCargo: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                >
                  <option value="Etiquetador">Etiquetador</option>
                  <option value="Bodeguero">Bodeguero</option>
                  <option value="Ayudante">Ayudante</option>
                  <option value="Despachador">Despachador</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Descripción del Cargo <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.DescripcionDelCargo}
                  onChange={(e) => setFormData({ ...formData, DescripcionDelCargo: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
                  rows={3}
                  minLength={10}
                  maxLength={500}
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Mínimo 10 caracteres</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Estado del Cargo <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.EstadoDelCargo}
                  onChange={(e) => setFormData({ ...formData, EstadoDelCargo: e.target.value as 'Activo' | 'Inactivo' })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                >
                  <option value="Activo">Activo</option>
                  <option value="Inactivo">Inactivo</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Sueldo Base (mín. $150.000) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.SueldoBase}
                  onChange={(e) => setFormData({ ...formData, SueldoBase: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  min={150000}
                  step={1000}
                  required
                />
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
                  className="flex-1 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
                >
                  {editingPosition ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}