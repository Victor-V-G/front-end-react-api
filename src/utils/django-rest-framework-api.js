import axios from "axios";

// ======================================================
// CONFIG AXIOS
// ======================================================

export const api = axios.create({
  baseURL: "http://localhost:8000/",
});

// Interceptor → agrega automáticamente el token en cada request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Helper: establecer header Authorization en el cliente axios y en localStorage
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem("access_token", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    localStorage.removeItem("access_token");
    delete api.defaults.headers.common["Authorization"];
  }
};

// Helper: limpiar token de axios y localStorage
export const clearAuthToken = () => {
  localStorage.removeItem("access_token");
  delete api.defaults.headers.common["Authorization"];
};

// ======================================================
// AUTHENTICATION
// ======================================================

// LOGIN (token access + refresh)
export const login = (credenciales) => {
  console.log("📝 Enviando credenciales al backend:", credenciales);
  console.log("📝 URL completa:", "http://localhost:8000/api/token/");
  return api.post("api/token/", credenciales).then((response) => {
    console.log("✅ Login exitoso:", response.data);
    return response;
  }).catch((error) => {
    console.error("❌ Error en login - Status:", error.response?.status);
    console.error("❌ Response data:", error.response?.data);
    console.error("❌ Error completo:", error);
    throw error;
  });
};

// OBTENER PERFIL DEL USUARIO ACTUAL (requiere token)
export const getCurrentUser = () => {
  console.log("📝 Fetching current user from /me/ endpoint");
  return api.get("me/").catch((error) => {
    console.error("❌ Error fetching user - Status:", error.response?.status);
    console.error("❌ Response data:", error.response?.data);
    throw error;
  });
};

// REGISTER (crear nuevo usuario)
export const register = (data) => {
  return api.post("usuarios/", data);
};

// Crear usuario permitiendo que el backend maneje UserAuth
export const registerWithUserAuth = async (data) => {
  try {
    // Enviar datos incluyendo UserAuth como ID de usuario Django existente
    const payload = {
      Username: data.Username,
      CorreoElectronico: data.CorreoElectronico,
      Password: data.Password,
      Empleado: data.Empleado || null,
      Cargo: data.Cargo || null,
      UserAuth: data.UserAuth,  // ID del User de Django existente
    };

    console.log("Enviando payload a /usuarios/:", payload);
    const usuarioRes = await api.post("usuarios/", payload);

    return usuarioRes;
  } catch (error) {
    console.error("Error en registro:", error.response?.data || error.message);
    throw error;
  }
};

// REFRESH TOKEN
export const refreshToken = (refresh) => {
  return api.post("api/token/refresh/", { refresh });
};

// LOGOUT
export const logout = (refreshToken) => {
  return api.post("api/logout/", { refresh: refreshToken });
};

// USUARIOS
// ======================================================

const URL_USUARIO = "usuarios/";

export const getAllUsuario = () => api.get(URL_USUARIO);
export const getUsuarioById = (id) => api.get(`${URL_USUARIO}${id}/`);
export const createUsuario = (data) => api.post(URL_USUARIO, data);
export const updateUsuario = (id, data) =>
  api.patch(`${URL_USUARIO}${id}/`, data);
export const deleteUsuario = (id) => api.delete(`${URL_USUARIO}${id}/`);

// OBTENER USUARIOS DE DJANGO AUTH (User model)
export const getAllAuthUsers = () => {
  // El endpoint puede ser /api/auth/users/ o similar, pero intentaremos con /usuarios/
  // y filtraremos por los relacionados
  return api.get("usuarios/").then(res => {
    // Extraer todos los usuarios con UserAuth válido
    return res;
  });
};

// ======================================================
// EMPLEADOS
// ======================================================

const URL_EMPLEADO = "empleados/";

export const getAllEmpleado = () => api.get(URL_EMPLEADO);
export const getEmpleadoById = (id) => api.get(`${URL_EMPLEADO}${id}/`);
export const createEmpleado = (data) => api.post(URL_EMPLEADO, data);
export const updateEmpleado = (id, data) =>
  api.patch(`${URL_EMPLEADO}${id}/`, data);
export const deleteEmpleado = (id) =>
  api.delete(`${URL_EMPLEADO}${id}/`);

// ======================================================
// PRODUCTOS
// ======================================================

const URL_PRODUCTO = "productos/";

export const getAllProducto = () => api.get(URL_PRODUCTO);
export const getProductoById = (id) => api.get(`${URL_PRODUCTO}${id}/`);
export const createProducto = (data) => api.post(URL_PRODUCTO, data);
export const updateProducto = (id, data) =>
  api.patch(`${URL_PRODUCTO}${id}/`, data);
export const deleteProducto = (id) =>
  api.delete(`${URL_PRODUCTO}${id}/`);

// ======================================================
// CARGOS
// ======================================================

const URL_CARGO = "cargos/";

export const getAllCargo = () => api.get(URL_CARGO);
export const getCargoById = (id) => api.get(`${URL_CARGO}${id}/`);
export const createCargo = (data) => api.post(URL_CARGO, data);
export const updateCargo = (id, data) =>
  api.patch(`${URL_CARGO}${id}/`, data);
export const deleteCargo = (id) =>
  api.delete(`${URL_CARGO}${id}/`);

// ======================================================
// BODEGAS
// ======================================================

const URL_BODEGA = "bodegas/";

export const getAllBodega = () => api.get(URL_BODEGA);
export const getBodegaById = (id) => api.get(`${URL_BODEGA}${id}/`);
export const createBodega = (data) => api.post(URL_BODEGA, data);
export const updateBodega = (id, data) =>
  api.patch(`${URL_BODEGA}${id}/`, data);
export const deleteBodega = (id) =>
  api.delete(`${URL_BODEGA}${id}/`);

// ======================================================
// CATEGORIAS
// ======================================================

const URL_CATEGORIA = "categoriaProducto/";

export const getAllCategoria = () => api.get(URL_CATEGORIA);
export const getCategoriaById = (id) =>
  api.get(`${URL_CATEGORIA}${id}/`);
export const createCategoria = (data) =>
  api.post(URL_CATEGORIA, data);
export const updateCategoria = (id, data) =>
  api.patch(`${URL_CATEGORIA}${id}/`, data);
export const deleteCategoria = (id) =>
  api.delete(`${URL_CATEGORIA}${id}/`);

// ======================================================
// AUDITORÍAS
// (ReadOnly — NO se crea ni modifica nada desde el front)
// ======================================================

// BODEGA
const URL_AUD_BODEGA = "auditoriaBodega/";
export const getAllAuditoriaBodega = () => api.get(URL_AUD_BODEGA);
export const getAuditoriaBodegaById = (id) =>
  api.get(`${URL_AUD_BODEGA}${id}/`);

// CARGO
const URL_AUD_CARGO = "auditoriaCargo/";
export const getAllAuditoriaCargo = () => api.get(URL_AUD_CARGO);
export const getAuditoriaCargoById = (id) =>
  api.get(`${URL_AUD_CARGO}${id}/`);

// CATEGORÍA
const URL_AUD_CATEGORIA = "auditoriaCategoria/";
export const getAllAuditoriaCategoria = () => api.get(URL_AUD_CATEGORIA);
export const getAuditoriaCategoriaById = (id) =>
  api.get(`${URL_AUD_CATEGORIA}${id}/`);

// EMPLEADO
const URL_AUD_EMPLEADO = "auditoriaEmpleados/";
export const getAllAuditoriaEmpleado = () =>
  api.get(URL_AUD_EMPLEADO);
export const getAuditoriaEmpleadoById = (id) =>
  api.get(`${URL_AUD_EMPLEADO}${id}/`);

// PRODUCTO
const URL_AUD_PRODUCTO = "auditoriaProducto/";
export const getAllAuditoriaProducto = () =>
  api.get(URL_AUD_PRODUCTO);
export const getAuditoriaProductoById = (id) =>
  api.get(`${URL_AUD_PRODUCTO}${id}/`);

// USUARIO
const URL_AUD_USUARIO = "auditoriaUsuario/";
export const getAllAuditoriaUsuario = () =>
  api.get(URL_AUD_USUARIO);
export const getAuditoriaUsuarioById = (id) =>
  api.get(`${URL_AUD_USUARIO}${id}/`);
