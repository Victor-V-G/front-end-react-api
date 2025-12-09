import { useForm } from "react-hook-form";
import { register as registerUsuario } from "../../utils/django-rest-framework-api";

export function AgregarUsuarioForm({ cerrarModal }) {

  const { register, handleSubmit, reset } = useForm();

  const onSubmitF = handleSubmit(async (data) => {
    try {
      await registerUsuario(data);
      reset();
      cerrarModal();
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Error al registrar usuario");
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

      <input
        type="number"
        placeholder="ID Empleado (opcional)"
        {...register("empleado")}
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
