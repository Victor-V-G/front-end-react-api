import { useForm } from "react-hook-form";
import { createBodega } from "../../utils/django-rest-framework-api";

export function AgregarBodegaForm({ cerrarModal }) {

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitSuccessful }, 
    reset 
  } = useForm();

  const onSubmitF = handleSubmit(async (data) => {
    // Mapear a nombres de campos Django (PascalCase)
    const payload = {
      NombreBodega: data.nombre_bodega,
      UbicacionBodega: data.ubicacion_bodega,
      EstadoBodega: data.estado_bodega,
      ObservacionesBodega: data.observaciones_bodega,
    };
    const res = await createBodega(payload);
    console.log(res);

    reset();
    cerrarModal();
  });

  return (
    <div className="p-4">
      <form onSubmit={onSubmitF} className="space-y-4">

        {isSubmitSuccessful && (
          <span className="text-green-600 block text-center">
            ✅ Bodega creada correctamente
          </span>
        )}

        <input
          type="text"
          placeholder="Nombre Bodega"
          {...register("nombre_bodega", { required: true, minLength: 5 })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.nombre_bodega && <span>Campo obligatorio</span>}

        <input
          type="text"
          placeholder="Ubicación"
          {...register("ubicacion_bodega", { required: true, minLength: 5 })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.ubicacion_bodega && <span>Campo obligatorio</span>}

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
          {...register("observaciones_bodega", { required: true, minLength: 10 })}
          className="w-full border px-4 py-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Registrar Bodega
        </button>
      </form>
    </div>
  );
}
