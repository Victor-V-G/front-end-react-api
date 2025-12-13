"use client";

import { useEffect, useState } from "react";
import { Briefcase, Plus, X, Trash2, Pencil, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { 
  getAllCargo, 
  deleteCargo 
} from "../../utils/django-rest-framework-api";

import { AgregarCargoForm } from "../forms/AgregarCargo";
import { EditarCargoForm } from "../forms/EditarCargo";

export function Positions() {

  const [cargos, setCargos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [cargoSeleccionado, setCargoSeleccionado] = useState(null);
  const [recargar, setRecargar] = useState(false);
  const [showPermissionError, setShowPermissionError] = useState(false);
  const navigate = useNavigate();

  // ============================================================
  // 🔄 CARGAR CARGOS
  // ============================================================
  async function loadCargos() {
    try {
      const res = await getAllCargo();

      const data = Array.isArray(res.data)
        ? res.data
        : res.data.results;

      setCargos(data);
    } catch (error) {
      if (error.response?.status === 403) {
        setShowPermissionError(true);
      } else {
        console.error("Error al cargar cargos:", error);
      }
    }
  }

  useEffect(() => {
    loadCargos();
  }, []);

  useEffect(() => {
    if (!isModalOpen && !isEditModalOpen) {
      loadCargos();
    }
  }, [isModalOpen, isEditModalOpen]);

  useEffect(() => {
    if (recargar) {
      loadCargos();
      setRecargar(false);
    }
  }, [recargar]);

  // ============================================================
  // 🗑️ ELIMINAR
  // ============================================================
  async function deleteCargoF(id_cargo) {
    if (!confirm("¿Seguro que deseas eliminar este cargo?")) return;

    await deleteCargo(id_cargo);
    setRecargar(true);
  }

  // ============================================================
  // ✏️ EDITAR
  // ============================================================
  function abrirModalEditar(id_cargo) {
    setCargoSeleccionado(id_cargo);
    setIsEditModalOpen(true);
  }

  function cerrarModalEditar() {
    setCargoSeleccionado(null);
    setIsEditModalOpen(false);
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Briefcase className="size-8 text-pink-600" />
          <h2 className="text-xl font-semibold">Gestión de Cargos</h2>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700"
        >
          <Plus className="size-5" />
          Nuevo Cargo
        </button>
      </div>

      {/* TABLA */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-3 px-3">ID</th>
              <th className="py-3 px-3">Tipo</th>
              <th className="py-3 px-3">Descripción</th>
              <th className="py-3 px-3">Estado</th>
              <th className="py-3 px-3">Sueldo Base</th>
              <th className="py-3 px-3 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(cargos) && cargos.map((c, idx) => {

              // IDs compatibles
              const id = c.id_cargo ?? c.IdCargo ?? c.IdCargos ?? idx;
              const tipo = c.tipo_cargo ?? c.TipoDeCargo ?? "";
              const descripcion = c.descripcion_cargo ?? c.DescripcionDelCargo ?? "";
              const estado = c.estado_cargo ?? c.EstadoDelCargo ?? "";
              const sueldo = c.sueldo_base ?? c.SueldoBase ?? null;

              return (
                <tr key={id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-3">{id}</td>
                  <td className="py-3 px-3">{tipo}</td>
                  <td className="py-3 px-3">{descripcion}</td>
                  <td className="py-3 px-3">{estado}</td>
                  <td className="py-3 px-3">
                    {sueldo != null ? `$${Number(sueldo).toLocaleString()}` : "—"}
                  </td>

                  <td className="py-3 px-3 text-center">
                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() => abrirModalEditar(id)}
                        className="text-blue-600 hover:text-blue-800 transition"
                      >
                        <Pencil className="size-5" />
                      </button>

                      <button
                        onClick={() => deleteCargoF(id)}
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

      {/* MODAL CREAR */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-lg font-semibold">Nuevo Cargo</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <AgregarCargoForm 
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
              <h3 className="text-lg font-semibold">Editar Cargo</h3>
              <button onClick={cerrarModalEditar}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <EditarCargoForm
                id_cargo={cargoSeleccionado}
                cerrarModal={() => {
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
                No cuentas con los permisos suficientes para acceder a este módulo de gestión de cargos.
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
