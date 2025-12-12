import { useForm } from "react-hook-form";
import { getCargoById, updateCargo } from "../../utils/django-rest-framework-api";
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
      const res = await getCargoById(id_cargo);
      // Mapear datos PascalCase del servidor a snake_case
      const mappedData = {
        tipo_cargo: res.data.TipoDeCargo || res.data.tipo_cargo || "",
        descripcion_cargo: res.data.DescripcionDelCargo || res.data.descripcion_cargo || "",
        estado_cargo: res.data.EstadoDelCargo || res.data.estado_cargo || "",
        sueldo_base: res.data.SueldoBase ?? res.data.sueldo_base ?? "",
      };
      console.log("Datos de cargo mapeados:", mappedData);
      reset(mappedData);
    }

    if (id_cargo) cargarCargo();
  }, [id_cargo, reset]);

  const onSubmitF = handleSubmit(async (data) => {
    // Mapear a nombres de campos Django (PascalCase)
    const payload = {
      TipoDeCargo: data.tipo_cargo,
      DescripcionDelCargo: data.descripcion_cargo,
      EstadoDelCargo: data.estado_cargo,
      SueldoBase: parseInt(data.sueldo_base),
    };
    const res = await updateCargo(id_cargo, payload);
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
