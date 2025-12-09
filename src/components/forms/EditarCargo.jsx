import { useForm } from "react-hook-form";
import { getAllCargoById, updateCargo } from "../../utils/django-rest-framework-api";
import { useEffect } from "react";

export function EditarCargoForm({ id_cargo }) {

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitSuccessful }, 
    reset 
  } = useForm();

  useEffect(() => {
    async function cargarCargo() {
      const res = await getAllCargoById(id_cargo);
      reset(res.data);
    }

    if (id_cargo) cargarCargo();
  }, [id_cargo, reset]);

  const onSubmitF = handleSubmit(async (data) => {
    const res = await updateCargo(id_cargo, data);
    console.log(res);
    reset();
  });

  return (
    <div className="p-4">
      <form onSubmit={onSubmitF} className="space-y-4">

        {isSubmitSuccessful && (
          <span className="text-green-600 block text-center">
            ✅ Cargo actualizado correctamente
          </span>
        )}

        <select {...register("tipo_cargo", { required: true })} className="w-full border px-4 py-2 rounded">
          <option value="Etiquetador">Etiquetador</option>
          <option value="Bodeguero">Bodeguero</option>
          <option value="Ayudante">Ayudante</option>
          <option value="Despachador">Despachador</option>
        </select>

        <textarea {...register("descripcion_cargo", { required: true })} className="w-full border px-4 py-2 rounded" />

        <select {...register("estado_cargo", { required: true })} className="w-full border px-4 py-2 rounded">
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>

        <input
          type="number"
          {...register("sueldo_base", { required: true, min: 150000 })}
          className="w-full border px-4 py-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-pink-600 text-white py-2 rounded hover:bg-pink-700"
        >
          Actualizar Cargo
        </button>
      </form>
    </div>
  );
}
