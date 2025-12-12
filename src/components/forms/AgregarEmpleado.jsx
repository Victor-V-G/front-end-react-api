import { useForm } from "react-hook-form";
import { createEmpleado } from "../../utils/django-rest-framework-api";

export function AgregarEmpleadoForm({ cerrarModal }) {   // ✅ RECIBE FUNCIÓN

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitSuccessful }, 
    reset 
  } = useForm();

  const onSubmitF = handleSubmit(async (data) => {
    // Mapear a nombres de campos Django (PascalCase)
    const payload = {
      RutEmpleado: data.rut_empleado,
      NombreEmpleado: data.nombre_empleado,
      ApellidoEmpleado: data.apellido_empleado,
      EdadEmpleado: parseInt(data.edad_empleado),
      NumeroTelefonoEmpleado: data.numero_telefonico,
    };
    const res = await createEmpleado(payload);
    console.log(res);

    reset();

    // ✅ CIERRA EL MODAL AUTOMÁTICAMENTE
    cerrarModal();
  });

  return (
    <div className="p-4">
      <form onSubmit={onSubmitF} className="space-y-4">

        {isSubmitSuccessful && (
          <span className="text-green-600 block text-center">
            ✅ Empleado registrado correctamente
          </span>
        )}

        {/* RUT */}
        <input
          type="text"
          placeholder="RUT (12345678-9)"
          {...register("rut_empleado", { required: true })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.rut_empleado && <span>Este campo es requerido</span>}

        {/* NOMBRE */}
        <input
          type="text"
          placeholder="Nombre"
          {...register("nombre_empleado", { required: true })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.nombre_empleado && <span>Este campo es requerido</span>}

        {/* APELLIDO */}
        <input
          type="text"
          placeholder="Apellido"
          {...register("apellido_empleado", { required: true })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.apellido_empleado && <span>Este campo es requerido</span>}

        {/* EDAD */}
        <input
          type="number"
          placeholder="Edad"
          {...register("edad_empleado", { required: true, min: 18, max: 99 })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.edad_empleado && <span>Este campo es requerido</span>}

        {/* TELÉFONO */}
        <input
          type="number"
          placeholder="Teléfono (912345678)"
          {...register("numero_telefonico", {
            required: true,
            min: 900000000,
            max: 999999999,
          })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.numero_telefonico && <span>Este campo es requerido</span>}

        {/* BOTÓN */}
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
        >
          Registrar Empleado
        </button>
      </form>
    </div>
  );
}
