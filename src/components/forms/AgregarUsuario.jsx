import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { registerWithUserAuth, getAllCargo, getAllEmpleado } from "../../utils/django-rest-framework-api";

export function AgregarUsuarioForm({ cerrarModal }) {

  const { register, handleSubmit, reset } = useForm();
  const [cargos, setCargos] = useState([]);

  useEffect(() => {
    async function loadCargos() {
      try {
        const res = await getAllCargo();
        const data = Array.isArray(res.data) ? res.data : res.data.results;
        setCargos(data);
      } catch (e) {
        console.error("Error cargando cargos:", e);
      }
    }
    loadCargos();
  }, []);

  const [empleados, setEmpleados] = useState([]);

  useEffect(() => {
    async function loadEmpleados() {
      try {
        const res = await getAllEmpleado();
        const data = Array.isArray(res.data) ? res.data : res.data.results;
        setEmpleados(data);
      } catch (e) {
        console.error("Error cargando empleados:", e);
      }
    }
    loadEmpleados();
  }, []);

  const onSubmitF = handleSubmit(async (data) => {
    try {
      // Mapear a nombres de campos Django (PascalCase)
      const payload = {
        Username: data.username,
        CorreoElectronico: data.correo_electronico,
        Password: data.password,
        Empleado: data.empleado ? parseInt(data.empleado) : null,
        Cargo: data.cargo ? parseInt(data.cargo) : null,
        UserAuth: data.userauth ? parseInt(data.userauth) : null,
      };
      console.log("Enviando payload:", payload);
      await registerWithUserAuth(payload);
      reset();
      cerrarModal();
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Error al registrar usuario: " + (error.response?.data?.detail || JSON.stringify(error.response?.data)));
    }
  });

  return (
    <form onSubmit={onSubmitF} className="space-y-4">

      <input
        type="text"
        placeholder="Username"
        {...register("username", { required: true })}
        className="w-full border px-4 py-2 rounded"
      />

      <input
        type="email"
        placeholder="Correo electrónico"
        {...register("correo_electronico", { required: true })}
        className="w-full border px-4 py-2 rounded"
      />

      <input
        type="password"
        placeholder="Contraseña"
        {...register("password", { required: true })}
        className="w-full border px-4 py-2 rounded"
      />

      <label className="block text-gray-700">Empleado (opcional)</label>
      <select
        {...register("empleado")}
        className="w-full border px-4 py-2 rounded"
      >
        <option value="">Sin asignar</option>
        {empleados.map((e) => {
          const id = e.id_empleado ?? e.IdEmpleado ?? e.id;
          const nombre = e.NombreEmpleado ?? `${e.nombre_empleado || ""} ${e.apellido_empleado || ""}`.trim();
          return (
            <option key={id} value={id}>{nombre || id}</option>
          );
        })}
      </select>

      <label className="block text-gray-700">Cargo</label>
      <select
        {...register("cargo", { required: true })}
        className="w-full border px-4 py-2 rounded"
      >
        <option value="">Seleccione un cargo</option>
        {cargos.map((c) => {
          const id = c.id_cargo ?? c.IdCargo ?? c.IdCargos ?? c.id;
          const tipo = c.tipo_cargo ?? c.TipoDeCargo ?? c.tipo ?? "";
          return (
            <option key={id} value={id}>{tipo}</option>
          );
        })}
      </select>

      <label className="block text-gray-700">Usuario Django (UserAuth) *</label>
      <input
        type="number"
        placeholder="ID del usuario Django"
        {...register("userauth", { required: true })}
        className="w-full border px-4 py-2 rounded"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Registrar Usuario
      </button>
    </form>
  );
}
