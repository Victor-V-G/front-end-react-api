import { useState } from 'react';
import { UserCog, Plus, Pencil, Trash2, X, Search } from 'lucide-react';

interface Employee {
  IdEmpleado: number;
  RutEmpleado: string;
  NombreEmpleado: string;
  ApellidoEmpleado: string;
  EdadEmpleado: number;
  NumeroTelefonoEmpleado: number;
}

export function Employees() {
  // ============================================================
  // DATOS DE EJEMPLO - Reemplazar con llamada a tu API Django
  // ============================================================
  const [employees, setEmployees] = useState<Employee[]>([
    { 
      IdEmpleado: 1, 
      RutEmpleado: '12345678-9', 
      NombreEmpleado: 'Ana', 
      ApellidoEmpleado: 'Martínez', 
      EdadEmpleado: 28,
      NumeroTelefonoEmpleado: 912345678
    },
    { 
      IdEmpleado: 2, 
      RutEmpleado: '87654321-K', 
      NombreEmpleado: 'Pedro', 
      ApellidoEmpleado: 'López', 
      EdadEmpleado: 35,
      NumeroTelefonoEmpleado: 987654321
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    RutEmpleado: '',
    NombreEmpleado: '',
    ApellidoEmpleado: '',
    EdadEmpleado: 18,
    NumeroTelefonoEmpleado: 0
  });

  const filteredEmployees = employees.filter(employee =>
    employee.NombreEmpleado.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.ApellidoEmpleado.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.RutEmpleado.includes(searchTerm)
  );

  // ============================================================
  // FUNCIÓN: handleSubmit
  // ============================================================
  // TODO: Reemplazar con llamada POST/PUT a tu API Django
  // ============================================================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingEmployee) {
      setEmployees(employees.map(employee => 
        employee.IdEmpleado === editingEmployee.IdEmpleado ? { ...formData, IdEmpleado: employee.IdEmpleado } : employee
      ));
    } else {
      setEmployees([...employees, { ...formData, IdEmpleado: Date.now() }]);
    }
    
    closeModal();
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setFormData({
      RutEmpleado: employee.RutEmpleado,
      NombreEmpleado: employee.NombreEmpleado,
      ApellidoEmpleado: employee.ApellidoEmpleado,
      EdadEmpleado: employee.EdadEmpleado,
      NumeroTelefonoEmpleado: employee.NumeroTelefonoEmpleado
    });
    setIsModalOpen(true);
  };

  // ============================================================
  // FUNCIÓN: handleDelete
  // ============================================================
  // TODO: Reemplazar con llamada DELETE a tu API Django
  // ============================================================
  const handleDelete = async (id: number) => {
    if (confirm('¿Está seguro de eliminar este empleado?')) {
      setEmployees(employees.filter(employee => employee.IdEmpleado !== id));
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingEmployee(null);
    setFormData({
      RutEmpleado: '',
      NombreEmpleado: '',
      ApellidoEmpleado: '',
      EdadEmpleado: 18,
      NumeroTelefonoEmpleado: 0
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <UserCog className="size-8 text-purple-600" />
          <h2>Gestión de Empleados</h2>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="size-5" />
          Nuevo Empleado
        </button>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search className="size-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar empleados..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-gray-700">RUT</th>
              <th className="text-left py-3 px-4 text-gray-700">Nombre</th>
              <th className="text-left py-3 px-4 text-gray-700">Apellido</th>
              <th className="text-left py-3 px-4 text-gray-700">Edad</th>
              <th className="text-left py-3 px-4 text-gray-700">Teléfono</th>
              <th className="text-right py-3 px-4 text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((employee) => (
              <tr key={employee.IdEmpleado} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4">{employee.RutEmpleado}</td>
                <td className="py-3 px-4">{employee.NombreEmpleado}</td>
                <td className="py-3 px-4">{employee.ApellidoEmpleado}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm">
                    {employee.EdadEmpleado} años
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600">+56 {employee.NumeroTelefonoEmpleado}</td>
                <td className="py-3 px-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(employee)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(employee.IdEmpleado)}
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
              <h3>{editingEmployee ? 'Editar Empleado' : 'Nuevo Empleado'}</h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X className="size-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  RUT (01234567-k) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.RutEmpleado}
                  onChange={(e) => setFormData({ ...formData, RutEmpleado: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="12345678-9"
                  maxLength={10}
                  pattern="^\d{7,8}-[\dKk]$"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Formato: 12345678-9 (con guion, sin puntos)</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.NombreEmpleado}
                  onChange={(e) => setFormData({ ...formData, NombreEmpleado: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  minLength={3}
                  maxLength={20}
                  pattern="^[a-zA-ZñÑáéíóúÁÉÍÓÚ\s]+$"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Solo letras, sin números ni caracteres especiales</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Apellido <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.ApellidoEmpleado}
                  onChange={(e) => setFormData({ ...formData, ApellidoEmpleado: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  minLength={3}
                  maxLength={55}
                  pattern="^[a-zA-ZñÑáéíóúÁÉÍÓÚ\s]+$"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Solo letras, sin números ni caracteres especiales</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Edad (18-99) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.EdadEmpleado}
                  onChange={(e) => setFormData({ ...formData, EdadEmpleado: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min={18}
                  max={99}
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Teléfono (912345678) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.NumeroTelefonoEmpleado || ''}
                  onChange={(e) => setFormData({ ...formData, NumeroTelefonoEmpleado: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="912345678"
                  min={900000000}
                  max={999999999}
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Debe comenzar con 9 y tener 9 dígitos</p>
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
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  {editingEmployee ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}