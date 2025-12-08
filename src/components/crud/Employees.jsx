"use client";

import { useEffect, useState } from "react";
import { UserCog, Plus, X } from "lucide-react";
import { getAllEmpleado } from "../../utils/django-rest-framework-api";
import { AgregarEmpleadoForm } from "../forms/AgregarEmpleado"

export function Employees() {
  const [employees, setEmployees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ============================================================
  // CARGAR EMPLEADOS DESDE DJANGO API
  // ============================================================
  
  // Funcion asincrona que llama a la API y recupera los datos mediante el GET
  async function loadEmpleado() {
      const res = await getAllEmpleado();
      setEmployees(res.data);
  }

  // Para cargar datos cuando se carga el componente
  useEffect(() => {
    loadEmpleado();
  }, []);

  // Para cuando se cierre el modal de agregar un empleado
  useEffect(() => {
    if (!isModalOpen) {
      loadEmpleado();
    }
  }, [isModalOpen]);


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

      {/* TABLA SOLO LECTURA */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="py-3 px-4 text-left">RUT</th>
              <th className="py-3 px-4 text-left">Nombre</th>
              <th className="py-3 px-4 text-left">Apellido</th>
              <th className="py-3 px-4 text-left">Edad</th>
              <th className="py-3 px-4 text-left">Teléfono</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr
                key={employee.id_empleado}
                className="border-b hover:bg-gray-50"
              >
                <td className="py-3 px-4">{employee.rut_empleado}</td>
                <td className="py-3 px-4">{employee.nombre_empleado}</td>
                <td className="py-3 px-4">{employee.apellido_empleado}</td>
                <td className="py-3 px-4">
                  {employee.edad_empleado} años
                </td>
                <td className="py-3 px-4">
                  +56 {employee.numero_telefonico}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL SOLO PARA CARGAR COMPONENTE */}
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
                <AgregarEmpleadoForm/>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
