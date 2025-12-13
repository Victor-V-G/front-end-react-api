"use client";

import { useEffect, useState } from "react";
import { UserCog, Plus, X, Trash2, Pencil, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getAllEmpleado, deleteEmpleado } from "../../utils/django-rest-framework-api";
import { AgregarEmpleadoForm } from "../forms/AgregarEmpleado";
import { EditarEmpleadoForm } from "../forms/EditarEmpleado";

export function Employees() {

  const [empleados, setEmpleados] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState(null);
  const [recargar, setRecargar] = useState(false);
  const [showPermissionError, setShowPermissionError] = useState(false);
  const navigate = useNavigate();

  // ============================================================
  // 🔄 CARGAR EMPLEADOS
  // ============================================================
  async function loadEmpleado() {
    try {
      const res = await getAllEmpleado();
      const data = Array.isArray(res.data) ? res.data : res.data.results;
      setEmpleados(data);
    } catch (error) {
      if (error.response?.status === 403) {
        setShowPermissionError(true);
      } else {
        console.error("Error al cargar empleados:", error);
      }
    }
  }

  useEffect(() => {
    loadEmpleado();
  }, []);

  useEffect(() => {
    if (!isModalOpen && !isEditModalOpen) {
      loadEmpleado();
    }
  }, [isModalOpen, isEditModalOpen]);

  useEffect(() => {
    if (recargar) {
      loadEmpleado();
      setRecargar(false);
    }
  }, [recargar]);

  // ============================================================
  // 🗑️ ELIMINAR EMPLEADO
  // ============================================================
  async function deleteEmpleadoF(id_empleado) {
    if (!confirm("¿Seguro que deseas eliminar este empleado?")) return;

    await deleteEmpleado(id_empleado);
    setRecargar(true);
  }

  // ============================================================
  // ✏️ ABRIR / CERRAR MODAL EDITAR
  // ============================================================
  function abrirModalEditar(id_empleado) {
    setEmpleadoSeleccionado(id_empleado);
    setIsEditModalOpen(true);
  }

  function cerrarModalEditar() {
    setEmpleadoSeleccionado(null);
    setIsEditModalOpen(false);
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <UserCog className="size-8 text-purple-600" />
          <h2 className="text-xl font-semibold">Gestión de Empleados</h2>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
        >
          <Plus className="size-5" />
          Nuevo Empleado
        </button>
      </div>

      {/* TABLA */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-3 px-4 text-left">RUT</th>
              <th className="py-3 px-4 text-left">Nombre</th>
              <th className="py-3 px-4 text-left">Apellido</th>
              <th className="py-3 px-4 text-left">Edad</th>
              <th className="py-3 px-4 text-left">Teléfono</th>
              <th className="py-3 px-4 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(empleados) && empleados.map((empleado, idx) => {
              
              const id = empleado.id_empleado ?? empleado.IdEmpleado ?? idx;
              const rut = empleado.rut_empleado ?? empleado.RutEmpleado ?? "";
              const nombre = empleado.nombre_empleado ?? empleado.NombreEmpleado ?? "";
              const apellido = empleado.apellido_empleado ?? empleado.ApellidoEmpleado ?? "";
              const edad = empleado.edad_empleado ?? empleado.EdadEmpleado ?? null;
              const telefono =
                empleado.numero_telefonico ??
                empleado.NumeroTelefonoEmpleado ??
                "";

              const telefonoFormateado =
                telefono && telefono.toString().length === 9
                  ? `+56 9 ${telefono.toString().slice(1, 5)} ${telefono.toString().slice(5)}`
                  : telefono || "—";

              return (
                <tr key={id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{rut}</td>
                  <td className="py-3 px-4">{nombre}</td>
                  <td className="py-3 px-4">{apellido}</td>
                  <td className="py-3 px-4">{edad ? `${edad} años` : "—"}</td>
                  <td className="py-3 px-4">{telefonoFormateado}</td>

                  {/* ACCIONES */}
                  <td className="py-3 px-4 text-center">
                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() => abrirModalEditar(id)}
                        className="text-blue-600 hover:text-blue-800 transition"
                        title="Editar empleado"
                      >
                        <Pencil className="size-5" />
                      </button>

                      <button
                        onClick={() => deleteEmpleadoF(id)}
                        className="text-red-600 hover:text-red-800 transition"
                        title="Eliminar empleado"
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
              <h3 className="text-lg font-semibold">Nuevo Empleado</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <AgregarEmpleadoForm 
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
              <h3 className="text-lg font-semibold">Editar Empleado</h3>
              <button onClick={cerrarModalEditar}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <EditarEmpleadoForm 
                id_empleado={empleadoSeleccionado}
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
        <>
          {/* Overlay que no cubre la sidebar */}
          <div className="fixed top-0 bottom-0 left-100 right-0 bg-black bg-opacity-50 flex items-center justify-center z-40"></div>
          <div className="fixed top-0 bottom-0 left-100 right-0 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-2xl w-100 max-w-md mx-4 p-8 border border-gray-200">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-red-600">
                  Permisos Insuficientes
                </h3>
                <button onClick={() => navigate('/home')} className="text-gray-400 hover:text-gray-600 transition">
                  <X className="size-6" />
                </button>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed text-center">
                No cuentas con los permisos suficientes para acceder a este módulo de gestión de empleados.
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
