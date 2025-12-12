import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

import {
  getUsuarioById,
  updateUsuario,
  getAllCargo,
  getAllEmpleado
} from "../../utils/django-rest-framework-api";

export function EditarUsuarioForm({ id_usuario, cerrarModal }) {

  const { register, handleSubmit, reset } = useForm();
  const [cargos, setCargos] = useState([]);
  const [empleados, setEmpleados] = useState([]);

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

  useEffect(() => {
    async function cargarUsuario() {
      const res = await getUsuarioById(id_usuario);
      // Mapear datos PascalCase del servidor a snake_case para los campos del formulario
      const mappedData = {
        username: res.data.Username || res.data.username || "",
        correo_electronico: res.data.CorreoElectronico || res.data.correo_electronico || "",
        password: "", // No cargar password por seguridad
        empleado: res.data.Empleado ?? res.data.empleado ?? "",
        cargo: res.data.Cargo ?? res.data.cargo ?? "",
        userauth: res.data.UserAuth ?? res.data.userauth ?? "",
      };
      console.log("Datos cargados mapeados:", mappedData);
      reset(mappedData);
    }
    if (id_usuario) cargarUsuario();
  }, [id_usuario, reset]);

  const onSubmitF = handleSubmit(async (data) => {
    try {
      // Mapear a nombres de campos Django (PascalCase)
      let payload = {
        Username: data.username,
        CorreoElectronico: data.correo_electronico,
        Empleado: data.empleado ? parseInt(data.empleado) : null,
        Cargo: data.cargo ? parseInt(data.cargo) : null,
      };

      // Solo incluir password si se proporciona
      if (data.password) {
        payload.Password = data.password;
      }

      // Solo incluir UserAuth si se proporciona
      if (data.userauth) {
        payload.UserAuth = parseInt(data.userauth);
      }

      console.log("Enviando payload de actualización:", payload);
      await updateUsuario(id_usuario, payload);
      reset();
      cerrarModal();

    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Error al actualizar usuario");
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
        placeholder="Nueva contraseña (opcional)"
        {...register("password")}
        className="w-full border px-4 py-2 rounded"
      />

      <input
        type="number"
        placeholder="ID Empleado"
        {...register("empleado")}
        className="w-full border px-4 py-2 rounded"
      />

      <label className="block text-gray-700">Cargo (opcional)</label>
      <select
        {...register("cargo")}
        className="w-full border px-4 py-2 rounded"
      >
        <option value="">Sin asignar</option>
        {cargos.map((c) => {
          const id = c.id_cargo ?? c.IdCargo ?? c.IdCargos ?? c.id;
          const tipo = c.tipo_cargo ?? c.TipoDeCargo ?? c.tipo ?? "";
          return (
            <option key={id} value={id}>{tipo}</option>
          );
        })}
      </select>

      <label className="block text-gray-700">Usuario Django (UserAuth) (opcional)</label>
      <input
        type="number"
        placeholder="ID del usuario Django"
        {...register("userauth")}
        className="w-full border px-4 py-2 rounded"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Actualizar Usuario
      </button>
    </form>
  );
}
