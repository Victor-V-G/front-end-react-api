"use client";

import { useEffect, useState } from "react";
import { FileText, LogOut } from "lucide-react";
import {
  getAllAuditoriaBodega,
  getAllAuditoriaCargo,
  getAllAuditoriaCategoria,
  getAllAuditoriaEmpleado,
  getAllAuditoriaProducto,
  getAllAuditoriaUsuario,
} from "../../utils/django-rest-framework-api";

export function Auditorias() {
  const [auditorias, setAuditorias] = useState({
    bodega: [],
    cargo: [],
    categoria: [],
    empleado: [],
    producto: [],
    usuario: [],
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("bodega");

  // =====================================================
  // 🔄 CARGAR TODAS LAS AUDITORÍAS
  // =====================================================
  async function loadAuditorias() {
    try {
      setLoading(true);
      const [bodega, cargo, categoria, empleado, producto, usuario] = await Promise.all([
        getAllAuditoriaBodega(),
        getAllAuditoriaCargo(),
        getAllAuditoriaCategoria(),
        getAllAuditoriaEmpleado(),
        getAllAuditoriaProducto(),
        getAllAuditoriaUsuario(),
      ]);

      setAuditorias({
        bodega: Array.isArray(bodega.data) ? bodega.data : bodega.data.results || [],
        cargo: Array.isArray(cargo.data) ? cargo.data : cargo.data.results || [],
        categoria: Array.isArray(categoria.data) ? categoria.data : categoria.data.results || [],
        empleado: Array.isArray(empleado.data) ? empleado.data : empleado.data.results || [],
        producto: Array.isArray(producto.data) ? producto.data : producto.data.results || [],
        usuario: Array.isArray(usuario.data) ? usuario.data : usuario.data.results || [],
      });
    } catch (e) {
      console.error("Error cargando auditorías:", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAuditorias();
  }, []);

  // =====================================================
  // 📊 RENDERIZAR TABLA DE AUDITORÍAS
  // =====================================================
  const renderAuditoriaTable = (data, type) => {
    if (!data || data.length === 0) {
      return (
        <div className="text-center py-8 text-gray-500">
          No hay auditorías registradas para {type}
        </div>
      );
    }

    // Obtener columnas dinámicamente
    const firstItem = data[0];
    const columns = Object.keys(firstItem).filter(
      (key) => !key.startsWith("_") && key !== "id"
    );

    return (
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="py-3 px-4 text-left font-semibold">ID</th>
              {columns.slice(0, 5).map((col) => (
                <th key={col} className="py-3 px-4 text-left font-semibold">
                  {col.replace(/_/g, " ").toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => {
              const id = item.id ?? item.IdAuditoria ?? idx;
              return (
                <tr key={id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{id}</td>
                  {columns.slice(0, 5).map((col) => {
                    let value = item[col];
                    // Formatear valores
                    if (value === null) value = "—";
                    if (typeof value === "boolean") value = value ? "Sí" : "No";
                    if (typeof value === "object") value = JSON.stringify(value);
                    return (
                      <td key={col} className="py-3 px-4 text-gray-700">
                        {String(value).substring(0, 50)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  const tabs = [
    { id: "bodega", label: "Auditoría Bodegas", count: auditorias.bodega.length },
    { id: "cargo", label: "Auditoría Cargos", count: auditorias.cargo.length },
    { id: "categoria", label: "Auditoría Categorías", count: auditorias.categoria.length },
    { id: "empleado", label: "Auditoría Empleados", count: auditorias.empleado.length },
    { id: "producto", label: "Auditoría Productos", count: auditorias.producto.length },
    { id: "usuario", label: "Auditoría Usuarios", count: auditorias.usuario.length },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      {/* HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <FileText className="size-8 text-gray-600" />
        <h2 className="text-2xl font-semibold">Auditorías del Sistema</h2>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">
          Cargando auditorías...
        </div>
      ) : (
        <>
          {/* TABS */}
          <div className="flex flex-wrap gap-2 mb-6 border-b">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-medium border-b-2 transition ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-800"
                }`}
              >
                {tab.label}
                <span className="ml-2 inline-block bg-gray-200 text-gray-800 px-2 py-1 rounded-full text-xs">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* TABLA DE CONTENIDO */}
          <div className="mt-6">
            {activeTab === "bodega" && renderAuditoriaTable(auditorias.bodega, "Bodegas")}
            {activeTab === "cargo" && renderAuditoriaTable(auditorias.cargo, "Cargos")}
            {activeTab === "categoria" && renderAuditoriaTable(auditorias.categoria, "Categorías")}
            {activeTab === "empleado" && renderAuditoriaTable(auditorias.empleado, "Empleados")}
            {activeTab === "producto" && renderAuditoriaTable(auditorias.producto, "Productos")}
            {activeTab === "usuario" && renderAuditoriaTable(auditorias.usuario, "Usuarios")}
          </div>

          {/* RESUMEN */}
          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 text-blue-800">
              <LogOut className="size-5" />
              <span className="font-medium">
                Total de auditorías: {Object.values(auditorias).reduce((sum, arr) => sum + arr.length, 0)}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
