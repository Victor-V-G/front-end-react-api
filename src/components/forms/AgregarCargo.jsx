import { useForm } from "react-hook-form";
import { createCargo } from "../../utils/django-rest-framework-api";

export function AgregarCargoForm({ cerrarModal }) {

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitSuccessful }, 
    reset 
  } = useForm();

  const onSubmitF = handleSubmit(async (data) => {
    // Mapear a nombres de campos Django (PascalCase)
    const payload = {
      TipoDeCargo: data.tipo_cargo,
      DescripcionDelCargo: data.descripcion_cargo,
      EstadoDelCargo: data.estado_cargo,
      SueldoBase: parseInt(data.sueldo_base),
    };
    const res = await createCargo(payload);
    console.log(res);
    reset();
    cerrarModal();
  });

  return (
    <div className="p-4">
      <form onSubmit={onSubmitF} className="space-y-4">

        {isSubmitSuccessful && (
          <span className="text-green-600 block text-center">
            ✅ Cargo creado correctamente
          </span>
        )}

        <select
          {...register("tipo_cargo", { required: true })}
          className="w-full border px-4 py-2 rounded"
        >
          <option value="Etiquetador">Etiquetador</option>
          <option value="Bodeguero">Bodeguero</option>
          <option value="Ayudante">Ayudante</option>
          <option value="Despachador">Despachador</option>
        </select>

        <textarea
          placeholder="Descripción del cargo"
          {...register("descripcion_cargo", { required: true, minLength: 10 })}
          className="w-full border px-4 py-2 rounded"
        />

        <select
          {...register("estado_cargo", { required: true })}
          className="w-full border px-4 py-2 rounded"
        >
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>

        <input
          type="number"
          placeholder="Sueldo Base"
          {...register("sueldo_base", { required: true, min: 150000 })}
          className="w-full border px-4 py-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-pink-600 text-white py-2 rounded hover:bg-pink-700"
        >
          Registrar Cargo
        </button>
      </form>
    </div>
  );
}
