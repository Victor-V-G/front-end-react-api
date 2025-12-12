import { useForm } from "react-hook-form";
import { getCategoriaById, updateCategoria } from "../../utils/django-rest-framework-api";
import { useEffect } from "react";

export function EditarCategoriaForm({ id_categoria }) {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset
  } = useForm();

  useEffect(() => {
    async function cargarCategoria() {
      const res = await getCategoriaById(id_categoria);
      // Mapear datos PascalCase del servidor a snake_case
      const mappedData = {
        nombre_categoria: res.data.NombreCategoria || res.data.nombre_categoria || "",
        descripcion: res.data.Descripcion || res.data.descripcion || "",
        estado: res.data.Estado || res.data.estado || "",
        observaciones: res.data.Observaciones || res.data.observaciones || "",
      };
      console.log("Datos de categoría mapeados:", mappedData);
      reset(mappedData);
    }

    if (id_categoria) cargarCategoria();
  }, [id_categoria, reset]);

  const onSubmitF = handleSubmit(async (data) => {
    // Mapear a nombres de campos Django (PascalCase)
    const payload = {
      NombreCategoria: data.nombre_categoria,
      Descripcion: data.descripcion,
      Estado: data.estado,
      Observaciones: data.observaciones,
    };
    const res = await updateCategoria(id_categoria, payload);
    console.log(res);
    reset();
  });

  return (
    <div className="p-4">
      <form onSubmit={onSubmitF} className="space-y-4">

        {isSubmitSuccessful && (
          <span className="text-green-600 block text-center">
            ✅ Categoría actualizada correctamente
          </span>
        )}

        <input
          type="text"
          {...register("nombre_categoria", { required: true })}
          className="w-full border px-4 py-2 rounded"
        />

        <textarea
          {...register("descripcion", { required: true })}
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
          {...register("observaciones", { required: true })}
          className="w-full border px-4 py-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700"
        >
          Actualizar Categoría
        </button>
      </form>
    </div>
  );
}
