"use client";

import { useEffect, useState } from "react";
import { UserCog, Plus, X, Trash2 } from "lucide-react";
import { getAllEmpleado, deleteEmpleado } from "../../utils/django-rest-framework-api";
import { AgregarEmpleadoForm } from "../forms/AgregarEmpleado";

export function Employees() {
  const [empleados, setEmpleados] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recargar, setRecargar] = useState(Boolean)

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
    if (!isModalOpen) {
      loadEmpleado();
    }
  }, [isModalOpen]);

  useEffect(() => {
    loadEmpleado();
    setRecargar(false);
  }, [recargar === true]);

  // ============================================================
  // FUNCIÓN PARA ELIMINAR
  // ============================================================
  async function deleteEmpleadoF(id_empleado) {
    const res = await deleteEmpleado(id_empleado)
    console.log(res)
    setRecargar(true)
    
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

                {/* BOTÓN ELIMINAR */}
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => deleteEmpleadoF(empleado.id_empleado)}
                    className="text-red-600 hover:text-red-800 transition"
                    title="Eliminar empleado"
                  >
                    <Trash2 className="size-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-lg w-full">
            <div className="flex justify-between items-center p-6 border-b">
              <h3>Nuevo Empleado</h3>

              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <div className="text-gray-500 text-center">
                <AgregarEmpleadoForm />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
