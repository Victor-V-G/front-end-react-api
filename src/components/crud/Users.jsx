
"use client";

import { useEffect, useState } from "react";
import { Users as UsersIcon, Plus, X, Trash2, Pencil } from "lucide-react";

import {
  getAllUsuario,
  deleteUsuarioPerfil
} from "../../utils/django-rest-framework-api";

import { AgregarUsuarioForm } from "../forms/AgregarUsuario";
import { EditarUsuarioForm } from "../forms/EditarUsuario";

export function Users() {
  const [usuarios, setUsuarios] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

  // ==============================
  // CARGAR USUARIOS
  // ==============================
  async function loadUsuarios() {
    const res = await getAllUsuario();
    const data = Array.isArray(res.data) ? res.data : res.data.results;
    setUsuarios(data);
  }

  useEffect(() => {
    loadUsuarios();
  }, []);

  useEffect(() => {
    if (!isModalOpen && !isEditModalOpen) {
      loadUsuarios();
    }
  }, [isModalOpen, isEditModalOpen]);

  // ==============================
  // ELIMINAR
  // ==============================
  async function deleteUsuarioF(id_usuario) {
    const confirmar = confirm("¿Eliminar este usuario?");
    if (!confirmar) return;

    await deleteUsuarioPerfil(id_usuario);
    loadUsuarios();
  }

  // ==============================
  // EDITAR
  // ==============================
  function abrirModalEditar(id_usuario) {
    setUsuarioSeleccionado(id_usuario);
    setIsEditModalOpen(true);
  }

  function cerrarModalEditar() {
    setUsuarioSeleccionado(null);
    setIsEditModalOpen(false);
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <UsersIcon className="size-8 text-blue-600" />
          <h2 className="text-lg font-semibold">Gestión de Usuarios</h2>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus className="size-5" />
          Nuevo Usuario
        </button>
      </div>

      {/* TABLA */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">Username</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Empleado</th>
              <th className="py-3 px-4 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">{u.id}</td>
                <td className="py-3 px-4 font-medium">{u.username}</td>
                <td className="py-3 px-4">{u.correo_electronico}</td>
                <td className="py-3 px-4">{u.empleado ?? "Sin asignar"}</td>

                <td className="py-3 px-4 text-center">
                  <div className="flex justify-center gap-4">

                    <button
                      onClick={() => abrirModalEditar(u.id)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Pencil className="size-5" />
                    </button>

                    <button
                      onClick={() => deleteUsuarioF(u.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="size-5" />
                    </button>

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL CREAR */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3>Nuevo Usuario</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>
            <div className="p-6">
              <AgregarUsuarioForm cerrarModal={() => setIsModalOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* MODAL EDITAR */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3>Editar Usuario</h3>
              <button onClick={cerrarModalEditar}>
                <X />
              </button>
            </div>
            <div className="p-6">
              <EditarUsuarioForm
                id_usuario={usuarioSeleccionado}
                cerrarModal={cerrarModalEditar}
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
