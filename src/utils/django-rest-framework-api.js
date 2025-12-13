import axios from "axios";

// ======================================================
// CONFIGURACIÓN CENTRAL DE AXIOS
// ======================================================
// Creamos una instancia "api" para NO repetir la URL del backend.
// Todo lo que hagas con api.get/post/etc se construye como:
//   baseURL + "ruta/"
// Ej: baseURL = http://localhost:8000/
//     api.get("usuarios/") => GET http://localhost:8000/usuarios/
export const api = axios.create({
  baseURL: "http://localhost:8000/",
});

// ======================================================
// INTERCEPTOR: AGREGA TOKEN AUTOMÁTICO A CADA REQUEST
// ======================================================
// Este interceptor corre ANTES de cada request.
// Su misión: si existe access_token en localStorage,
// agrega el header Authorization: Bearer <token>
// Así NO tienes que pasarlo manualmente en cada endpoint.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");

  if (token) {
    // Header estándar para JWT en DRF SimpleJWT
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ======================================================
// HELPERS DE TOKEN (SESION)
// ======================================================

/**
 * setAuthToken(token)
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Guarda el token en localStorage (persistencia)
 * - Configura el header Authorization por defecto en Axios
 *
 * ¿Por qué sirve?
 * - Para que al recargar la página tu app aún tenga el token
 * - Para que api.get/post/etc ya incluya Authorization automáticamente
 */
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem("access_token", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    localStorage.removeItem("access_token");
    delete api.defaults.headers.common["Authorization"];
  }
};

/**
 * clearAuthToken()
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Borra el token del localStorage
 * - Borra el header Authorization por defecto
 *
 * ¿Cuándo se usa?
 * - En logout
 * - Si el backend te devuelve 401 (no autorizado)
 */
export const clearAuthToken = () => {
  localStorage.removeItem("access_token");
  delete api.defaults.headers.common["Authorization"];
};

// ======================================================
// AUTHENTICATION (JWT)
// ======================================================

/**
 * login(credenciales)
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Envía username/password al endpoint de SimpleJWT
 * - El backend responde con access y refresh token
 *
 * Request:
 *   POST http://localhost:8000/api/token/
 *   Body: { username: "...", password: "..." }
 *
 * Response (típico):
 *   { access: "...", refresh: "..." }
 *
 * Retorno:
 * - Retorna una Promesa de Axios (response)
 * - Si falla, lanza error para que el componente lo capture
 */
export const login = (credenciales) => {
  console.log("Enviando credenciales al backend:", credenciales);
  console.log("URL completa:", "http://localhost:8000/api/token/");

  return api
    .post("api/token/", credenciales)
    .then((response) => {
      console.log("Login exitoso:", response.data);
      return response;
    })
    .catch((error) => {
      console.error("Error en login - Status:", error.response?.status);
      console.error("Response data:", error.response?.data);
      console.error("Error completo:", error);
      throw error;
    });
};

/**
 * getCurrentUser()
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Llama a un endpoint que debería devolver el usuario autenticado.
 * - Requiere JWT válido, porque el interceptor enviará Authorization.
 *
 * Request:
 *   GET http://localhost:8000/me/
 *
 * Retorno:
 * - Promesa Axios: response con los datos del usuario
 *
 * Nota:
 * - Este endpoint /me/ lo tienes que implementar en tu backend
 *   (o usar uno equivalente).
 */
export const getCurrentUser = () => {
  console.log("Fetching current user from /me/ endpoint");
  return api.get("me/").catch((error) => {
    console.error("Error fetching user - Status:", error.response?.status);
    console.error("Response data:", error.response?.data);
    throw error;
  });
};

/**
 * register(data)
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Crea un usuario en tu API (modelo Usuarios)
 *
 * Request:
 *   POST http://localhost:8000/usuarios/
 *   Body: data (depende de tu serializer)
 */
export const register = (data) => {
  return api.post("usuarios/", data);
};

/**
 * registerWithUserAuth(data)
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Crea un usuario de tu modelo "Usuarios"
 *   enlazándolo a un User de Django (auth_user) mediante UserAuth
 *
 * ¿Por qué existe?
 * - Porque a veces tu modelo Usuarios es "perfil" extendido,
 *   y el login real lo maneja auth_user / SimpleJWT.
 */
export const registerWithUserAuth = async (data) => {
  try {
    const payload = {
      Username: data.Username,
      CorreoElectronico: data.CorreoElectronico,
      Password: data.Password,
      Empleado: data.Empleado || null,
      Cargo: data.Cargo || null,
      UserAuth: data.UserAuth, // ID del User de Django existente
    };

    console.log("Enviando payload a /usuarios/:", payload);
    const usuarioRes = await api.post("usuarios/", payload);

    return usuarioRes;
  } catch (error) {
    console.error("Error en registro:", error.response?.data || error.message);
    throw error;
  }
};

/**
 * refreshToken(refresh)
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Pide un access token nuevo usando el refresh token
 *
 * Request:
 *   POST http://localhost:8000/api/token/refresh/
 *   Body: { refresh: "<refresh_token>" }
 */
export const refreshToken = (refresh) => {
  return api.post("api/token/refresh/", { refresh });
};

/**
 * logout(refreshToken)
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Llama un endpoint de logout (si lo implementaste) para invalidar refresh
 *
 * Request:
 *   POST http://localhost:8000/api/logout/
 *   Body: { refresh: "<refresh_token>" }
 */
export const logout = (refreshToken) => {
  return api.post("api/logout/", { refresh: refreshToken });
};

// ======================================================
// USUARIOS (CRUD)
// ======================================================

// Base del endpoint de usuarios.
// Se usa para construir rutas consistentemente.
const URL_USUARIO = "usuarios/";

/**
 * getAllUsuario()
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Trae TODOS los usuarios desde el backend
 *
 * Request:
 *   GET http://localhost:8000/usuarios/
 *
 * Retorna:
 * - Promesa Axios (response)
 *
 * Uso:
 *   const res = await getAllUsuario();
 *   setUsuarios(res.data);
 */
export const getAllUsuario = () => api.get(URL_USUARIO);

/**
 * getUsuarioById(id)
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Trae 1 usuario por su ID
 *
 * Request:
 *   GET http://localhost:8000/usuarios/{id}/
 *
 * Ej:
 *   getUsuarioById(5) => GET http://localhost:8000/usuarios/5/
 */
export const getUsuarioById = (id) => api.get(`${URL_USUARIO}${id}/`);

/**
 * createUsuario(data)
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Crea un usuario nuevo
 *
 * Request:
 *   POST http://localhost:8000/usuarios/
 *   Body: data
 */
export const createUsuario = (data) => api.post(URL_USUARIO, data);

/**
 * updateUsuario(id, data)
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Actualiza PARCIALMENTE un usuario (PATCH)
 * - PATCH = no necesitas enviar todos los campos, solo los que cambian.
 *
 * Request:
 *   PATCH http://localhost:8000/usuarios/{id}/
 *   Body: data
 */
export const updateUsuario = (id, data) =>
  api.patch(`${URL_USUARIO}${id}/`, data);

/**
 * deleteUsuario(id)
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Elimina un usuario
 *
 * Request:
 *   DELETE http://localhost:8000/usuarios/{id}/
 */
export const deleteUsuario = (id) => api.delete(`${URL_USUARIO}${id}/`);

// ======================================================
// EMPLEADOS (CRUD)
// ======================================================

const URL_EMPLEADO = "empleados/";

/**
 * getAllEmpleado()
 * ------------------------------------------------------
 * - Trae todos los empleados
 * - GET http://localhost:8000/empleados/
 */
export const getAllEmpleado = () => api.get(URL_EMPLEADO);

/**
 * getEmpleadoById(id)
 * ------------------------------------------------------
 * - Trae un empleado por ID
 * - GET http://localhost:8000/empleados/{id}/
 */
export const getEmpleadoById = (id) => api.get(`${URL_EMPLEADO}${id}/`);

/**
 * createEmpleado(data)
 * ------------------------------------------------------
 * - Crea un empleado
 * - POST http://localhost:8000/empleados/
 */
export const createEmpleado = (data) => api.post(URL_EMPLEADO, data);

/**
 * updateEmpleado(id, data)
 * ------------------------------------------------------
 * - Actualiza parcialmente un empleado (PATCH)
 * - PATCH http://localhost:8000/empleados/{id}/
 */
export const updateEmpleado = (id, data) =>
  api.patch(`${URL_EMPLEADO}${id}/`, data);

/**
 * deleteEmpleado(id)
 * ------------------------------------------------------
 * - Elimina un empleado
 * - DELETE http://localhost:8000/empleados/{id}/
 */
export const deleteEmpleado = (id) => api.delete(`${URL_EMPLEADO}${id}/`);

// ======================================================
// PRODUCTOS (CRUD)
// ======================================================

const URL_PRODUCTO = "productos/";

/**
 * getAllProducto()
 * - Trae todos los productos
 * - GET http://localhost:8000/productos/
 */
export const getAllProducto = () => api.get(URL_PRODUCTO);

/**
 * getProductoById(id)
 * - Trae un producto por ID
 * - GET http://localhost:8000/productos/{id}/
 */
export const getProductoById = (id) => api.get(`${URL_PRODUCTO}${id}/`);

/**
 * createProducto(data)
 * - Crea un producto
 * - POST http://localhost:8000/productos/
 */
export const createProducto = (data) => api.post(URL_PRODUCTO, data);

/**
 * updateProducto(id, data)
 * - Actualiza parcialmente un producto (PATCH)
 * - PATCH http://localhost:8000/productos/{id}/
 */
export const updateProducto = (id, data) =>
  api.patch(`${URL_PRODUCTO}${id}/`, data);

/**
 * deleteProducto(id)
 * - Elimina un producto
 * - DELETE http://localhost:8000/productos/{id}/
 */
export const deleteProducto = (id) => api.delete(`${URL_PRODUCTO}${id}/`);

// ======================================================
// CARGOS (CRUD)
// ======================================================

const URL_CARGO = "cargos/";

/**
 * getAllCargo()
 * - Trae todos los cargos
 * - GET http://localhost:8000/cargos/
 */
export const getAllCargo = () => api.get(URL_CARGO);

/**
 * getCargoById(id)
 * - Trae 1 cargo por ID
 * - GET http://localhost:8000/cargos/{id}/
 */
export const getCargoById = (id) => api.get(`${URL_CARGO}${id}/`);

/**
 * createCargo(data)
 * - Crea un cargo
 * - POST http://localhost:8000/cargos/
 */
export const createCargo = (data) => api.post(URL_CARGO, data);

/**
 * updateCargo(id, data)
 * - Actualiza parcialmente (PATCH)
 * - PATCH http://localhost:8000/cargos/{id}/
 */
export const updateCargo = (id, data) =>
  api.patch(`${URL_CARGO}${id}/`, data);

/**
 * deleteCargo(id)
 * - Elimina un cargo
 * - DELETE http://localhost:8000/cargos/{id}/
 */
export const deleteCargo = (id) => api.delete(`${URL_CARGO}${id}/`);

// ======================================================
// BODEGAS (CRUD)
// ======================================================

const URL_BODEGA = "bodegas/";

/**
 * getAllBodega()
 * - Trae todas las bodegas
 * - GET http://localhost:8000/bodegas/
 */
export const getAllBodega = () => api.get(URL_BODEGA);

/**
 * getBodegaById(id)
 * - Trae 1 bodega por ID
 * - GET http://localhost:8000/bodegas/{id}/
 */
export const getBodegaById = (id) => api.get(`${URL_BODEGA}${id}/`);

/**
 * createBodega(data)
 * - Crea una bodega
 * - POST http://localhost:8000/bodegas/
 */
export const createBodega = (data) => api.post(URL_BODEGA, data);

/**
 * updateBodega(id, data)
 * - Actualiza parcialmente una bodega (PATCH)
 * - PATCH http://localhost:8000/bodegas/{id}/
 */
export const updateBodega = (id, data) =>
  api.patch(`${URL_BODEGA}${id}/`, data);

/**
 * deleteBodega(id)
 * - Elimina una bodega
 * - DELETE http://localhost:8000/bodegas/{id}/
 */
export const deleteBodega = (id) => api.delete(`${URL_BODEGA}${id}/`);

// ======================================================
// CATEGORÍAS (CRUD)
// ======================================================

const URL_CATEGORIA = "categoriaProducto/";

/**
 * getAllCategoria()
 * ------------------------------------------------------
 * ¿Qué hace?
 * - Obtiene TODAS las categorías de productos desde el backend.
 *
 * ¿Qué petición hace?
 * - HTTP GET
 *
 * ¿A qué URL EXACTA pega?
 * - baseURL + URL_CATEGORIA
 * - http://localhost:8000/ + "categoriaProducto/"
 * = GET http://localhost:8000/categoriaProducto/
 *
 * ¿Qué retorna?
 * - Retorna una Promesa de Axios (response)
 * - Los datos normalmente vienen en:
 *    res.data
 *   o si hay paginación:
 *    res.data.results
 *
 * Ejemplo de uso:
 *   const res = await getAllCategoria();
 *   const data = Array.isArray(res.data) ? res.data : res.data.results;
 *   setCategorias(data);
 */
export const getAllCategoria = () => api.get(URL_CATEGORIA);

/**
 * getCategoriaById(id)
 * ------------------------------------------------------
 * - Trae 1 categoría por ID
 * - GET http://localhost:8000/categoriaProducto/{id}/
 */
export const getCategoriaById = (id) => api.get(`${URL_CATEGORIA}${id}/`);

/**
 * createCategoria(data)
 * ------------------------------------------------------
 * - Crea una categoría
 * - POST http://localhost:8000/categoriaProducto/
 */
export const createCategoria = (data) => api.post(URL_CATEGORIA, data);

/**
 * updateCategoria(id, data)
 * ------------------------------------------------------
 * - Actualiza parcialmente (PATCH)
 * - PATCH http://localhost:8000/categoriaProducto/{id}/
 */
export const updateCategoria = (id, data) =>
  api.patch(`${URL_CATEGORIA}${id}/`, data);

/**
 * deleteCategoria(id)
 * ------------------------------------------------------
 * - Elimina una categoría
 * - DELETE http://localhost:8000/categoriaProducto/{id}/
 */
export const deleteCategoria = (id) => api.delete(`${URL_CATEGORIA}${id}/`);

// ======================================================
// AUDITORÍAS (SOLO LECTURA)
// ======================================================
// IMPORTANTE: estas rutas solo se consultan con GET.
// No hay create/update/delete desde el front por decisión de seguridad.

const URL_AUD_BODEGA = "auditoriaBodega/";
export const getAllAuditoriaBodega = () => api.get(URL_AUD_BODEGA);
export const getAuditoriaBodegaById = (id) => api.get(`${URL_AUD_BODEGA}${id}/`);

const URL_AUD_CARGO = "auditoriaCargo/";
export const getAllAuditoriaCargo = () => api.get(URL_AUD_CARGO);
export const getAuditoriaCargoById = (id) => api.get(`${URL_AUD_CARGO}${id}/`);

const URL_AUD_CATEGORIA = "auditoriaCategoria/";
export const getAllAuditoriaCategoria = () => api.get(URL_AUD_CATEGORIA);
export const getAuditoriaCategoriaById = (id) => api.get(`${URL_AUD_CATEGORIA}${id}/`);

const URL_AUD_EMPLEADO = "auditoriaEmpleados/";
export const getAllAuditoriaEmpleado = () => api.get(URL_AUD_EMPLEADO);
export const getAuditoriaEmpleadoById = (id) => api.get(`${URL_AUD_EMPLEADO}${id}/`);

const URL_AUD_PRODUCTO = "auditoriaProducto/";
export const getAllAuditoriaProducto = () => api.get(URL_AUD_PRODUCTO);
export const getAuditoriaProductoById = (id) => api.get(`${URL_AUD_PRODUCTO}${id}/`);

const URL_AUD_USUARIO = "auditoriaUsuario/";
export const getAllAuditoriaUsuario = () => api.get(URL_AUD_USUARIO);
export const getAuditoriaUsuarioById = (id) => api.get(`${URL_AUD_USUARIO}${id}/`);
