"use client";

import { useEffect, useState } from "react";
import { UserCog, Plus, X, Trash2, Pencil } from "lucide-react";
import { getAllEmpleado, deleteEmpleado } from "../../utils/django-rest-framework-api";
import { AgregarEmpleadoForm } from "../forms/AgregarEmpleado";
import { EditarEmpleadoForm } from "../forms/EditarEmpleado";

export function Employees() {
  const [empleados, setEmpleados] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);       // Modal CREAR
  const [isEditModalOpen, setIsEditModalOpen] = useState(false); // ✅ Modal EDITAR
  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState(null); // ✅
  const [recargar, setRecargar] = useState(false);

  // ============================================================
  // CARGAR EMPLEADOS DESDE DJANGO API
  // ============================================================
  async function loadEmpleado() {
    const res = await getAllEmpleado();
    setEmpleados(res.data);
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
    if (recargar === true) {
      loadEmpleado();
      setRecargar(false);
    }
  }, [recargar]);

  // ============================================================
  // FUNCIÓN PARA ELIMINAR
  // ============================================================
  async function deleteEmpleadoF(id_empleado) {
    const res = await deleteEmpleado(id_empleado);
    console.log(res);
    setRecargar(true);
  }

  // ============================================================
  // ✅ ABRIR MODAL DE EDITAR
  // ============================================================
  function abrirModalEditar(id_empleado) {
    setEmpleadoSeleccionado(id_empleado);   // Guardamos el id empleado
    setIsEditModalOpen(true);            // Abrimos modal
  }

  // ============================================================
  // ✅ CERRAR MODAL DE EDITAR
  // ============================================================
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
          <h2>Gestión de Empleados</h2>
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
        <table className="w-full">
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
            {empleados.map((empleado) => (
              <tr
                key={empleado.id_empleado}
                className="border-b hover:bg-gray-50"
              >
                <td className="py-3 px-4">{empleado.rut_empleado}</td>
                <td className="py-3 px-4">{empleado.nombre_empleado}</td>
                <td className="py-3 px-4">{empleado.apellido_empleado}</td>
                <td className="py-3 px-4">
                  {empleado.edad_empleado} años
                </td>
                <td className="py-3 px-4">
                  +56 {empleado.numero_telefonico}
                </td>

                {/* ✅ ACCIONES */}
                <td className="py-3 px-4 text-center">
                  <div className="flex justify-center gap-4">

                    {/* ✅ BOTÓN EDITAR → ABRE MODAL */}
                    <button
                      onClick={() => abrirModalEditar(empleado.id_empleado)}
                      className="text-blue-600 hover:text-blue-800 transition"
                      title="Editar empleado"
                    >
                      <Pencil className="size-5" />
                    </button>

                    {/* ✅ BOTÓN ELIMINAR */}
                    <button
                      onClick={() => deleteEmpleadoF(empleado.id_empleado)}
                      className="text-red-600 hover:text-red-800 transition"
                      title="Eliminar empleado"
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

      {/* ====================================================== */}
      {/* ✅ MODAL CREAR EMPLEADO */}
      {/* ====================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3>Nuevo Empleado</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <AgregarEmpleadoForm cerrarModal={() => setIsModalOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* ====================================================== */}
      {/* MODAL EDITAR EMPLEADO */}
      {/* ====================================================== */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3>Editar Empleado</h3>
              <button onClick={cerrarModalEditar}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <EditarEmpleadoForm id_empleado={empleadoSeleccionado} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
