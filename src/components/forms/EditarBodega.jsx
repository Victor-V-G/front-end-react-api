import { useForm } from "react-hook-form";
import { getAllBodegaById, updateBodega } from "../../utils/django-rest-framework-api";
import { useEffect } from "react";

export function EditarBodegaForm({ id_bodega }) {

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitSuccessful }, 
    reset 
  } = useForm();

  useEffect(() => {
    async function cargarBodega() {
      const res = await getAllBodegaById(id_bodega);
      reset(res.data);
    }

    if (id_bodega) cargarBodega();
  }, [id_bodega, reset]);

  const onSubmitF = handleSubmit(async (data) => {
    const res = await updateBodega(id_bodega, data);
    console.log(res);
    reset();
  });

  return (
    <div className="p-4">
      <form onSubmit={onSubmitF} className="space-y-4">

        {isSubmitSuccessful && (
          <span className="text-green-600 block text-center">
            ✅ Bodega actualizada correctamente
          </span>
        )}

        <input
          type="text"
          placeholder="Nombre Bodega"
          {...register("nombre_bodega", { required: true })}
          className="w-full border px-4 py-2 rounded"
        />

        <input
          type="text"
          placeholder="Ubicación"
          {...register("ubicacion_bodega", { required: true })}
          className="w-full border px-4 py-2 rounded"
        />

        <select
          {...register("estado_bodega", { required: true })}
          className="w-full border px-4 py-2 rounded"
        >
          <option value="Activa">Activa</option>
          <option value="Inactiva">Inactiva</option>
          <option value="En Mantenimiento">En Mantenimiento</option>
        </select>

        <textarea
          placeholder="Observaciones"
          {...register("observaciones_bodega", { required: true })}
          className="w-full border px-4 py-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Actualizar Bodega
        </button>
      </form>
    </div>
  );
}
