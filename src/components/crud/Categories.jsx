"use client";

import { useEffect, useState } from "react";
import { Tag, Plus, X, Trash2, Pencil, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  getAllCategoria,
  deleteCategoria
} from "../../utils/django-rest-framework-api";

import { AgregarCategoriaForm } from "../forms/AgregarCategoria";
import { EditarCategoriaForm } from "../forms/EditarCategoria";

export function Categories() {

  const [categorias, setCategorias] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [recargar, setRecargar] = useState(false);
  const [showPermissionError, setShowPermissionError] = useState(false);
  const navigate = useNavigate();

  // ============================================================
  // 🔄 CARGAR CATEGORÍAS
  // ============================================================
  async function loadCategorias() {
    try {
      const res = await getAllCategoria();
      const data = Array.isArray(res.data) ? res.data : res.data.results;
      setCategorias(data);
    } catch (error) {
      if (error.response?.status === 403) {
        setShowPermissionError(true);
      } else {
        console.error("Error al cargar categorías:", error);
      }
    }
  }

  useEffect(() => {
    loadCategorias();
  }, []);

  useEffect(() => {
    if (!isModalOpen && !isEditModalOpen) {
      loadCategorias();
    }
  }, [isModalOpen, isEditModalOpen]);

  useEffect(() => {
    if (recargar) {
      loadCategorias();
      setRecargar(false);
    }
  }, [recargar]);

  // ============================================================
  // 🗑️ ELIMINAR
  // ============================================================
  async function deleteCategoriaF(id_categoria) {
    if (!confirm("¿Seguro que deseas eliminar esta categoría?")) return;
    await deleteCategoria(id_categoria);
    setRecargar(true);
  }

  // ============================================================
  // ✏️ EDITAR
  // ============================================================
  function abrirModalEditar(id_categoria) {
    setCategoriaSeleccionada(id_categoria);
    setIsEditModalOpen(true);
  }

  function cerrarModalEditar() {
    setCategoriaSeleccionada(null);
    setIsEditModalOpen(false);
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Tag className="size-8 text-orange-600" />
          <h2 className="text-xl font-semibold">Gestión de Categorías</h2>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
        >
          <Plus className="size-5" />
          Nueva Categoría
        </button>
      </div>

      {/* TABLA */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-3 px-3">ID</th>
              <th className="py-3 px-3">Nombre</th>
              <th className="py-3 px-3">Descripción</th>
              <th className="py-3 px-3">Estado</th>
              <th className="py-3 px-3">Observaciones</th>
              <th className="py-3 px-3 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(categorias) && categorias.map((c, idx) => {

              const id =
                c.id_categoria_producto ??
                c.IdCategoriaProducto ??
                c.IdCategoria ??
                idx;

              const nombre = c.nombre_categoria ?? c.NombreCategoria ?? "";
              const descripcion = c.descripcion ?? c.Descripcion ?? "";
              const estado = c.estado ?? c.Estado ?? "";
              const observaciones = c.observaciones ?? c.Observaciones ?? "";

              return (
                <tr key={id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-3">{id}</td>
                  <td className="py-3 px-3">{nombre}</td>
                  <td className="py-3 px-3">{descripcion}</td>
                  <td className="py-3 px-3">{estado}</td>
                  <td className="py-3 px-3">{observaciones}</td>

                  <td className="py-3 px-3 text-center">
                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() => abrirModalEditar(id)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Pencil className="size-5" />
                      </button>

                      <button
                        onClick={() => deleteCategoriaF(id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="size-5" />
                      </button>

                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

      {/* MODAL CREAR */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-lg font-semibold">Nueva Categoría</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <AgregarCategoriaForm
                cerrarModal={() => {
                  setIsModalOpen(false);
                  setRecargar(true);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL EDITAR */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-lg font-semibold">Editar Categoría</h3>
              <button onClick={cerrarModalEditar}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <EditarCategoriaForm
                id_categoria={categoriaSeleccionada}
                onEditComplete={() => {
                  cerrarModalEditar();
                  setRecargar(true);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL PERMISOS INSUFICIENTES */}
      {showPermissionError && (
        <div className="absolute inset-0 bg-opacity-50 flex items-center justify-center z-50 rounded-xl">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-8 border border-gray-200">
            
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-red-600">
                Permisos Insuficientes
              </h3>
              <button
                onClick={() => navigate("/home")}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                ✕
              </button>
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed text-center">
              No cuentas con los permisos suficientes para acceder a este módulo de gestión de categorías.
            </p>

            <div className="flex justify-center">
              <button
                onClick={() => navigate("/home/inicio")}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              >
                Salir al Home
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
