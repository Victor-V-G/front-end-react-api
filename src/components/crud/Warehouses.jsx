"use client";

import { useEffect, useState } from "react";
import { Warehouse, Plus, X, Trash2, Pencil, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { 
  getAllBodega, 
  deleteBodega 
} from "../../utils/django-rest-framework-api";

import { AgregarBodegaForm } from "../forms/AgregarBodega";
import { EditarBodegaForm } from "../forms/EditarBodega";

export function Warehouses() {

  const [bodegas, setBodegas] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [bodegaSeleccionada, setBodegaSeleccionada] = useState(null);
  const [showPermissionError, setShowPermissionError] = useState(false);
  const navigate = useNavigate();

  // =====================================================
  // 🔄 CARGAR TODAS LAS BODEGAS
  // =====================================================
  async function loadBodegas() {
    try {
      const res = await getAllBodega();

      const data = Array.isArray(res.data)
        ? res.data
        : res.data.results;

      setBodegas(data);
    } catch (error) {
      if (error.response?.status === 403) {
        setShowPermissionError(true);
      } else {
        console.error("Error cargando bodegas:", error);
      }
    }
  }

  // Cargar al montar el componente
  useEffect(() => {
    loadBodegas();
  }, []);

  // =====================================================
  // 🗑️ ELIMINAR BODEGA
  // =====================================================
  async function deleteBodegaF(id) {
    if (!confirm("¿Seguro que deseas eliminar esta bodega?")) return;

    try {
      await deleteBodega(id);
      loadBodegas(); // recargar
    } catch (e) {
      console.error("Error al eliminar bodega:", e);
    }
  }

  // =====================================================
  // ✏️ ABRIR MODAL EDITAR
  // =====================================================
  function abrirModalEditar(id_bodega) {
    setBodegaSeleccionada(id_bodega);
    setIsEditModalOpen(true);
  }

  function cerrarModalEditar() {
    setIsEditModalOpen(false);
    setBodegaSeleccionada(null);
    loadBodegas(); // recargar después de editar
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Warehouse className="size-8 text-indigo-600" />
          <h2 className="text-xl font-bold">Gestión de Bodegas</h2>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          <Plus className="size-5" />
          Nueva Bodega
        </button>
      </div>

      {/* TABLA */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-3 px-3 text-left">ID</th>
              <th className="py-3 px-3 text-left">Nombre</th>
              <th className="py-3 px-3 text-left">Ubicación</th>
              <th className="py-3 px-3 text-left">Estado</th>
              <th className="py-3 px-3 text-left">Observaciones</th>
              <th className="py-3 px-3 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(bodegas) && bodegas.map((b, idx) => {
              
              const id = b.id_bodega ?? b.IdBodega ?? idx;
              const nombre = b.nombre_bodega ?? b.NombreBodega ?? "";
              const ubicacion = b.ubicacion_bodega ?? b.UbicacionBodega ?? "";
              const estado = b.estado_bodega ?? b.EstadoBodega ?? "";
              const observaciones = b.observaciones_bodega ?? b.ObservacionesBodega ?? "";

              return (
                <tr key={id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-3">{id}</td>
                  <td className="py-3 px-3">{nombre}</td>
                  <td className="py-3 px-3">{ubicacion}</td>
                  <td className="py-3 px-3">{estado}</td>
                  <td className="py-3 px-3">{observaciones}</td>

                  <td className="py-3 px-3 text-center">
                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() => abrirModalEditar(id)}
                        className="text-blue-600 hover:text-blue-800 transition"
                      >
                        <Pencil className="size-5" />
                      </button>

                      <button
                        onClick={() => deleteBodegaF(id)}
                        className="text-red-600 hover:text-red-800 transition"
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

      {/* ===================================================== */}
      {/* 🟦 MODAL CREAR */}
      {/* ===================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-lg font-semibold">Nueva Bodega</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <AgregarBodegaForm 
                cerrarModal={() => {
                  setIsModalOpen(false);
                  loadBodegas();
                }} 
              />
            </div>
          </div>
        </div>
      )}

      {/* ===================================================== */}
      {/* 🟦 MODAL EDITAR */}
      {/* ===================================================== */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-lg font-semibold">Editar Bodega</h3>
              <button onClick={cerrarModalEditar}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <EditarBodegaForm 
                id_bodega={bodegaSeleccionada}
                onEditComplete={cerrarModalEditar}
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL PERMISOS INSUFICIENTES */}
      {showPermissionError && (
        <>
          {/* Overlay que no cubre la sidebar */}
          <div className="fixed top-0 bottom-0 left-64 right-0 bg-black bg-opacity-50 flex items-center justify-center z-40"></div>
          <div className="fixed top-0 bottom-0 left-64 right-0 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-8 border border-gray-200">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-red-600">
                  Permisos Insuficientes
                </h3>
                <button onClick={() => navigate('/home')} className="text-gray-400 hover:text-gray-600 transition">
                  <X className="size-6" />
                </button>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed text-center">
                No cuentas con los permisos suficientes para acceder a este módulo de gestión de bodegas.
              </p>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setShowPermissionError(false)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  <X className="size-4" />
                  Cerrar
                </button>
                <button
                  onClick={() => navigate('/home')}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  <LogOut className="size-4" />
                  Salir al Home
                </button>
              </div>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
