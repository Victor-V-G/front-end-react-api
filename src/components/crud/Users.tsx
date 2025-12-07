import { useState } from 'react';
import { Users as UsersIcon, Plus, Pencil, Trash2, X, Search } from 'lucide-react';

interface User {
  IdUsuarios: number;
  Username: string;
  Password?: string;
  CorreoElectronico: string;
  Empleado?: number | null;
  Cargo?: number | null;
}

export function Users() {
  // ============================================================
  // DATOS DE EJEMPLO - Reemplazar con llamada a tu API Django
  // ============================================================
  const [users, setUsers] = useState<User[]>([
    { IdUsuarios: 1, Username: 'admin01', CorreoElectronico: 'admin@ejemplo.com', Empleado: 1, Cargo: 1 },
    { IdUsuarios: 2, Username: 'maria_g', CorreoElectronico: 'maria@ejemplo.com', Empleado: 2, Cargo: 2 },
    { IdUsuarios: 3, Username: 'carlos_r', CorreoElectronico: 'carlos@ejemplo.com', Empleado: null, Cargo: 3 },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ 
    Username: '', 
    Password: '', 
    CorreoElectronico: '', 
    Empleado: null as number | null,
    Cargo: null as number | null
  });

  const filteredUsers = users.filter(user =>
    user.Username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.CorreoElectronico.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ============================================================
  // FUNCIÓN: handleSubmit
  // ============================================================
  // TODO: Reemplazar con llamada POST/PUT a tu API Django
  // Endpoint sugerido: POST /api/users/ o PUT /api/users/{id}/
  // ============================================================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingUser) {
      // TODO: Llamar a tu API para actualizar
      // await usersAPI.update(editingUser.IdUsuarios, formData);
      setUsers(users.map(user => 
        user.IdUsuarios === editingUser.IdUsuarios ? { ...formData, IdUsuarios: user.IdUsuarios } : user
      ));
    } else {
      // TODO: Llamar a tu API para crear
      // const newUser = await usersAPI.create(formData);
      setUsers([...users, { ...formData, IdUsuarios: Date.now() }]);
    }
    
    closeModal();
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({ 
      Username: user.Username, 
      Password: '', 
      CorreoElectronico: user.CorreoElectronico,
      Empleado: user.Empleado || null,
      Cargo: user.Cargo || null
    });
    setIsModalOpen(true);
  };

  // ============================================================
  // FUNCIÓN: handleDelete
  // ============================================================
  // TODO: Reemplazar con llamada DELETE a tu API Django
  // Endpoint sugerido: DELETE /api/users/{id}/
  // ============================================================
  const handleDelete = async (id: number) => {
    if (confirm('¿Está seguro de eliminar este usuario?')) {
      // TODO: await usersAPI.delete(id);
      setUsers(users.filter(user => user.IdUsuarios !== id));
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
    setFormData({ Username: '', Password: '', CorreoElectronico: '', Empleado: null, Cargo: null });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <UsersIcon className="size-8 text-blue-600" />
          <h2>Gestión de Usuarios</h2>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="size-5" />
          Nuevo Usuario
        </button>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search className="size-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar usuarios..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-gray-700">ID</th>
              <th className="text-left py-3 px-4 text-gray-700">Username</th>
              <th className="text-left py-3 px-4 text-gray-700">Correo Electrónico</th>
              <th className="text-left py-3 px-4 text-gray-700">Empleado ID</th>
              <th className="text-left py-3 px-4 text-gray-700">Cargo ID</th>
              <th className="text-right py-3 px-4 text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.IdUsuarios} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-600">{user.IdUsuarios}</td>
                <td className="py-3 px-4">{user.Username}</td>
                <td className="py-3 px-4 text-gray-600">{user.CorreoElectronico}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                    {user.Empleado || 'Sin asignar'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm">
                    {user.Cargo || 'Sin asignar'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(user)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(user.IdUsuarios)}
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
              <h3>{editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}</h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X className="size-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.Username}
                  onChange={(e) => setFormData({ ...formData, Username: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Mínimo 5 caracteres"
                  minLength={5}
                  maxLength={30}
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={formData.Password}
                  onChange={(e) => setFormData({ ...formData, Password: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Mínimo 5 caracteres, 1 letra y 1 número"
                  minLength={5}
                  maxLength={128}
                  required={!editingUser}
                />
                {editingUser && (
                  <p className="text-sm text-gray-500 mt-1">Dejar vacío para mantener la contraseña actual</p>
                )}
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Correo Electrónico <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.CorreoElectronico}
                  onChange={(e) => setFormData({ ...formData, CorreoElectronico: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  maxLength={100}
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Empleado (ID)
                </label>
                <input
                  type="number"
                  value={formData.Empleado || ''}
                  onChange={(e) => setFormData({ ...formData, Empleado: e.target.value ? Number(e.target.value) : null })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Opcional"
                />
                <p className="text-sm text-gray-500 mt-1">Ingrese el ID del empleado asociado</p>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Cargo (ID)
                </label>
                <input
                  type="number"
                  value={formData.Cargo || ''}
                  onChange={(e) => setFormData({ ...formData, Cargo: e.target.value ? Number(e.target.value) : null })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Opcional"
                />
                <p className="text-sm text-gray-500 mt-1">Ingrese el ID del cargo asociado</p>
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
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingUser ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}