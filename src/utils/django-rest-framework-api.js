import axios from 'axios'

// ============================
// AUTH
// ============================

// LOGIN
export const login = (credenciales) => {
  return axios.post("http://localhost:8000/authentication/login/", credenciales);
};

// REGISTER (crear user + token + usuario + empleado)
export const register = (data) => {
  return axios.post("http://localhost:8000/authentication/register/", data);
};


// ============================
// PERFIL USUARIO (MODELO Usuario)
// ============================

const URL_USUARIO = "http://localhost:8000/authentication/api/v1/usuario/";

export const getAllUsuario = () => axios.get(URL_USUARIO);

export const getUsuarioById = (id_usuario) =>
  axios.get(`${URL_USUARIO}${id_usuario}/`);

export const updateUsuario = (id_usuario, data) =>
  axios.patch(`${URL_USUARIO}${id_usuario}/`, data);

export const deleteUsuarioPerfil = (id_usuario) =>
  axios.delete(`${URL_USUARIO}${id_usuario}/`);


// Empleado
export const getAllEmpleado = () => {
    return axios.get('http://localhost:8000/empleado/api/v1/empleado/')
}

export const getAllEmpleadoById = (id_empleado) => {
    return axios.get(`http://localhost:8000/empleado/api/v1/empleado/${id_empleado}/`)
}

export const createEmpleado = (empleado) => {
    return axios.post('http://localhost:8000/empleado/api/v1/empleado/', empleado)
}

export const updateEmpleado = (id_empleado, empleado) => {
    return axios.put(`http://localhost:8000/empleado/api/v1/empleado/${id_empleado}/`, empleado)
}

export const deleteEmpleado = (id_empleado) => {
    return axios.delete(`http://localhost:8000/empleado/api/v1/empleado/${id_empleado}/`)
}


// Producto
const URL_PRODUCTO = ""; // <-- AQUÍ VA LA URL PRODUCTO

export const getAllProducto = () => {
  return axios.get(`${URL_PRODUCTO}`);
};

export const getAllProductoById = (id_producto) => {
  return axios.get(`${URL_PRODUCTO}${id_producto}/`);
};

export const createProducto = (producto) => {
  return axios.post(`${URL_PRODUCTO}`, producto);
};

export const updateProducto = (id_producto, producto) => {
  return axios.put(`${URL_PRODUCTO}${id_producto}/`, producto);
};

export const deleteProducto = (id_producto) => {
  return axios.delete(`${URL_PRODUCTO}${id_producto}/`);
};


// Cargo
const URL_CARGO = ""; // <-- AQUÍ VA LA URL CARGO

export const getAllCargo = () => {
  return axios.get(`${URL_CARGO}`);
};

export const getAllCargoById = (id_cargo) => {
  return axios.get(`${URL_CARGO}${id_cargo}/`);
};

export const createCargo = (cargo) => {
  return axios.post(`${URL_CARGO}`, cargo);
};

export const updateCargo = (id_cargo, cargo) => {
  return axios.put(`${URL_CARGO}${id_cargo}/`, cargo);
};

export const deleteCargo = (id_cargo) => {
  return axios.delete(`${URL_CARGO}${id_cargo}/`);
};


// Bodega
const URL_BODEGA = ""; // <-- AQUÍ VA LA URL BODEGA

export const getAllBodega = () => {
  return axios.get(`${URL_BODEGA}`);
};

export const getAllBodegaById = (id_bodega) => {
  return axios.get(`${URL_BODEGA}${id_bodega}/`);
};

export const createBodega = (bodega) => {
  return axios.post(`${URL_BODEGA}`, bodega);
};

export const updateBodega = (id_bodega, bodega) => {
  return axios.put(`${URL_BODEGA}${id_bodega}/`, bodega);
};

export const deleteBodega = (id_bodega) => {
  return axios.delete(`${URL_BODEGA}${id_bodega}/`);
};



// Categoria
const URL_CATEGORIA = ""; // <-- AQUÍ VA LA URL CATEGORIA

export const getAllCategoria = () => {
  return axios.get(`${URL_CATEGORIA}`);
};

export const getAllCategoriaById = (id_categoria) => {
  return axios.get(`${URL_CATEGORIA}${id_categoria}/`);
};

export const createCategoria = (categoria) => {
  return axios.post(`${URL_CATEGORIA}`, categoria);
};

export const updateCategoria = (id_categoria, categoria) => {
  return axios.put(`${URL_CATEGORIA}${id_categoria}/`, categoria);
};

export const deleteCategoria = (id_categoria) => {
  return axios.delete(`${URL_CATEGORIA}${id_categoria}/`);
};
