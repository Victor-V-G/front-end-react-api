"use client";

import { useEffect, useState } from "react";
import { Package, Plus, X, Trash2, Pencil } from "lucide-react";
import { getAllProducto, deleteProducto } from "../../utils/django-rest-framework-api";
import { AgregarProductoForm } from "../forms/AgregarProducto";
import { EditarProductoForm } from "../forms/EditarProducto";

export function Products() {

  const [productos, setProductos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [recargar, setRecargar] = useState(false);

  // ============================================================
  // 🔄 CARGAR PRODUCTOS
  // ============================================================
  async function loadProducto() {
    const res = await getAllProducto();

    // Compatibilidad con DRF (lista o paginación)
    const data = Array.isArray(res.data) ? res.data : res.data.results;

    setProductos(data);
  }

  useEffect(() => {
    loadProducto();
  }, []);

  useEffect(() => {
    if (!isModalOpen && !isEditModalOpen) {
      loadProducto();
    }
  }, [isModalOpen, isEditModalOpen]);

  useEffect(() => {
    if (recargar) {
      loadProducto();
      setRecargar(false);
    }
  }, [recargar]);

  // ============================================================
  // 🗑️ ELIMINAR PRODUCTO
  // ============================================================
  async function deleteProductoF(id_producto) {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;

    await deleteProducto(id_producto);
    setRecargar(true);
  }

  // ============================================================
  // ✏️ MODAL EDITAR
  // ============================================================
  function abrirModalEditar(id_producto) {
    setProductoSeleccionado(id_producto);
    setIsEditModalOpen(true);
  }

  function cerrarModalEditar() {
    setProductoSeleccionado(null);
    setIsEditModalOpen(false);
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Package className="size-8 text-green-600" />
          <h2 className="text-xl font-semibold">Gestión de Productos</h2>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          <Plus className="size-5" />
          Nuevo Producto
        </button>
      </div>

      {/* TABLA */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-3 px-3 text-left">ID</th>
              <th className="py-3 px-3 text-left">Código</th>
              <th className="py-3 px-3 text-left">Nombre</th>
              <th className="py-3 px-3 text-left">Marca</th>
              <th className="py-3 px-3 text-left">Valor</th>
              <th className="py-3 px-3 text-left">Stock</th>
              <th className="py-3 px-3 text-left">Vencimiento</th>
              <th className="py-3 px-3 text-left">Categoría</th>
              <th className="py-3 px-3 text-left">Bodega</th>
              <th className="py-3 px-3 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(productos) && productos.map((p, idx) => {

              const id = p.id_producto ?? p.IdProducto ?? idx;
              const codigo = p.codigo_de_barras ?? p.CodigoDeBarras ?? "";
              const nombre = p.nombre_producto ?? p.NombreProducto ?? "";
              const marca = p.marca_producto ?? p.MarcaProducto ?? "";
              const valor = p.valor_producto ?? p.ValorProducto ?? "";
              const stock = p.stock_producto ?? p.StockProducto ?? "";
              const fecha = p.fecha_de_vencimiento ?? p.FechaDeVencimiento ?? "";
              const categoria = p.categoria_producto ?? p.CategoriaProducto ?? "";
              const bodega = p.bodegas ?? p.Bodegas ?? "";

              return (
                <tr key={id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-3">{id}</td>
                  <td className="py-3 px-3">{codigo}</td>
                  <td className="py-3 px-3">{nombre}</td>
                  <td className="py-3 px-3">{marca}</td>

                  <td className="py-3 px-3">
                    {valor ? `$${Number(valor).toLocaleString()}` : "—"}
                  </td>

                  <td className="py-3 px-3">{stock || "—"}</td>
                  <td className="py-3 px-3">{fecha || "—"}</td>
                  <td className="py-3 px-3">{categoria || "—"}</td>
                  <td className="py-3 px-3">{bodega || "—"}</td>

                  {/* ACCIONES */}
                  <td className="py-3 px-3 text-center">
                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() => abrirModalEditar(id)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Pencil className="size-5" />
                      </button>

                      <button
                        onClick={() => deleteProductoF(id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="size-5" />
                      </button>

                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

      {/* ======================== MODAL CREAR ======================== */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-lg font-semibold">Nuevo Producto</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <AgregarProductoForm
                cerrarModal={() => {
                  setIsModalOpen(false);
                  loadProducto();
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* ======================== MODAL EDITAR ======================== */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl max-w-2xl w-50">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-lg font-semibold">Editar Producto</h3>
              <button onClick={cerrarModalEditar}>
                <X />
              </button>
            </div>

            <div className="p-6">
              <EditarProductoForm
                id_producto={productoSeleccionado}
                cerrarModal={cerrarModalEditar}
              />
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

