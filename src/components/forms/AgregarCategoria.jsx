import { useForm } from "react-hook-form";
import { createCategoria } from "../../utils/django-rest-framework-api";

export function AgregarCategoriaForm({ cerrarModal }) {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset
  } = useForm();

  const onSubmitF = handleSubmit(async (data) => {
    // Mapear nombres de campos a lo que Django espera (PascalCase)
    const payload = {
      NombreCategoria: data.nombre_categoria,
      Descripcion: data.descripcion,
      Estado: data.estado,
      Observaciones: data.observaciones,
    };

    const res = await createCategoria(payload);
    console.log(res);

    reset();
    cerrarModal();
  });

  return (
    <div className="p-4">
      <form onSubmit={onSubmitF} className="space-y-4">

        {isSubmitSuccessful && (
          <span className="text-green-600 block text-center">
            ✅ Categoría creada correctamente
          </span>
        )}

        <input
          type="text"
          placeholder="Nombre Categoría"
          {...register("nombre_categoria", { required: true, minLength: 3 })}
          className="w-full border px-4 py-2 rounded"
        />

        <textarea
          placeholder="Descripción"
          {...register("descripcion", { required: true, minLength: 10 })}
          className="w-full border px-4 py-2 rounded"
        />

        <select
          {...register("estado", { required: true })}
          className="w-full border px-4 py-2 rounded"
        >
          <option value="Activo">Activo</option>
          <option value="Pausado">Pausado</option>
        </select>

        <textarea
          placeholder="Observaciones"
          {...register("observaciones", { required: true, minLength: 10 })}
          className="w-full border px-4 py-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700"
        >
          Registrar Categoría
        </button>
      </form>
    </div>
  );
}
