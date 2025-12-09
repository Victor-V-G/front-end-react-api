import { useForm } from "react-hook-form";
import { useEffect } from "react";

import {
  getUsuarioById,
  updateUsuario
} from "../../utils/django-rest-framework-api";

export function EditarUsuarioForm({ id_usuario, cerrarModal }) {

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    async function cargarUsuario() {
      const res = await getUsuarioById(id_usuario);
      reset(res.data);
    }
    if (id_usuario) cargarUsuario();
  }, [id_usuario, reset]);

  const onSubmitF = handleSubmit(async (data) => {
    try {
      if (!data.password) delete data.password;

      await updateUsuario(id_usuario, data);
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

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Actualizar Usuario
      </button>
    </form>
  );
}
