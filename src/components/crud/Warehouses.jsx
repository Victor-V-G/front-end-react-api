"use client";

import { useEffect, useState } from "react";
import { Warehouse, Plus, X, Trash2, Pencil } from "lucide-react";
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
  const [recargar, setRecargar] = useState(false);

  // ===============================
  // ✅ CARGAR BODEGAS
  // ===============================
  async function loadBodegas() {
    const res = await getAllBodega();

    // ✅ Protección para paginación DRF
    const data = Array.isArray(res.data)
      ? res.data
      : res.data.results;

    setBodegas(data);
  }

  useEffect(() => {
    loadBodegas();
  }, []);

  useEffect(() => {
    if (!isModalOpen && !isEditModalOpen) {
      loadBodegas();
    }
  }, [isModalOpen, isEditModalOpen]);

  useEffect(() => {
    if (recargar === true) {
      loadBodegas();
      setRecargar(false);
    }
  }, [recargar]);

  // ===============================
  // ✅ ELIMINAR
  // ===============================
  async function deleteBodegaF(id_bodega) {
    const confirmar = confirm("¿Seguro que deseas eliminar esta bodega?");
    if (!confirmar) return;

    await deleteBodega(id_bodega);
    setRecargar(true);
  }

  // ===============================
  // ✅ MODAL EDITAR
  // ===============================
  function abrirModalEditar(id_bodega) {
    setBodegaSeleccionada(id_bodega);
    setIsEditModalOpen(true);
  }

  function cerrarModalEditar() {
    setBodegaSeleccionada(null);
    setIsEditModalOpen(false);
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Warehouse className="size-8 text-indigo-600" />
          <h2>Gestión de Bodegas</h2>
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
            {Array.isArray(bodegas) && bodegas.map((b) => (
              <tr key={b.id_bodega} className="border-b hover:bg-gray-50">
                <td className="py-3 px-3">{b.id_bodega}</td>
                <td className="py-3 px-3">{b.nombre_bodega}</td>
                <td className="py-3 px-3">{b.ubicacion_bodega}</td>
                <td className="py-3 px-3">{b.estado_bodega}</td>
                <td className="py-3 px-3">{b.observaciones_bodega}</td>

                <td className="py-3 px-3 text-center">
                  <div className="flex justify-center gap-4">

                    <button
                      onClick={() => abrirModalEditar(b.id_bodega)}
                      className="text-blue-600 hover:text-blue-800 transition"
                    >
                      <Pencil className="size-5" />
                    </button>

                    <button
                      onClick={() => deleteBodegaF(b.id_bodega)}
                      className="text-red-600 hover:text-red-800 transition"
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

      {/* ========================= */}
      {/* ✅ MODAL CREAR */}
      {/* ========================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3>Nueva Bodega</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <AgregarBodegaForm cerrarModal={() => setIsModalOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* ========================= */}
      {/* ✅ MODAL EDITAR */}
      {/* ========================= */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3>Editar Bodega</h3>
              <button onClick={cerrarModalEditar}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <EditarBodegaForm id_bodega={bodegaSeleccionada} />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
