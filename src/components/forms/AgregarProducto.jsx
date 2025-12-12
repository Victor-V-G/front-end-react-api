import { useForm } from "react-hook-form";
import { createProducto } from "../../utils/django-rest-framework-api";

export function AgregarProductoForm({ cerrarModal }) {

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitSuccessful }, 
    reset 
  } = useForm();

  const onSubmitF = handleSubmit(async (data) => {
    // Mapear a nombres de campos Django (PascalCase)
    const payload = {
      CodigoDeBarras: data.codigo_de_barras,
      NombreProducto: data.nombre_producto,
      MarcaProducto: data.marca_producto,
      ValorProducto: parseInt(data.valor_producto),
      StockProducto: parseInt(data.stock_producto),
      FechaDeVencimiento: data.fecha_de_vencimiento,
      CategoriaProducto: data.categoria_producto ? parseInt(data.categoria_producto) : null,
      Bodegas: data.bodegas ? parseInt(data.bodegas) : null,
    };

    const res = await createProducto(payload);
    console.log(res);

    reset();
    cerrarModal();
  });

  return (
    <div className="p-4">
      <form onSubmit={onSubmitF} className="space-y-4">

        {isSubmitSuccessful && (
          <span className="text-green-600 block text-center">
            ✅ Producto registrado correctamente
          </span>
        )}

        {/* CÓDIGO DE BARRAS */}
        <input
          type="text"
          placeholder="Código de Barras"
          {...register("codigo_de_barras", { required: true, maxLength: 100 })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.codigo_de_barras && <span>Este campo es requerido</span>}

        {/* NOMBRE PRODUCTO */}
        <input
          type="text"
          placeholder="Nombre del Producto"
          {...register("nombre_producto", { required: true, minLength: 5, maxLength: 60 })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.nombre_producto && <span>Este campo es requerido</span>}

        {/* MARCA */}
        <input
          type="text"
          placeholder="Marca"
          {...register("marca_producto", { required: true, minLength: 4, maxLength: 55 })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.marca_producto && <span>Este campo es requerido</span>}

        {/* VALOR */}
        <input
          type="number"
          placeholder="Valor (mínimo $1000)"
          {...register("valor_producto", { required: true, min: 1000 })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.valor_producto && <span>Mínimo permitido $1000</span>}

        {/* STOCK */}
        <input
          type="number"
          placeholder="Stock (mínimo 1)"
          {...register("stock_producto", { required: true, min: 1 })}
          className="w-full border px-4 py-2 rounded"
        />
        {errors.stock_producto && <span>Stock mínimo 1</span>}

        {/* FECHA DE VENCIMIENTO */}
        <input
          type="date"
          {...register("fecha_de_vencimiento", { required: true })}
          className="w-full border px-4 py-2 rounded"
          min={new Date().toISOString().split("T")[0]}
        />
        {errors.fecha_de_vencimiento && <span>Este campo es requerido</span>}

        {/* CATEGORÍA (ID) */}
        <input
          type="number"
          placeholder="ID Categoría (Opcional)"
          {...register("categoria_producto")}
          className="w-full border px-4 py-2 rounded"
        />

        {/* BODEGA (ID) */}
        <input
          type="number"
          placeholder="ID Bodega (Opcional)"
          {...register("bodegas")}
          className="w-full border px-4 py-2 rounded"
        />

        {/* BOTÓN */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Registrar Producto
        </button>
      </form>
    </div>
  );
}
