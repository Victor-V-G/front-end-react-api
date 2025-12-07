// Configuración de la API
// Reemplaza esta URL con la URL de tu API de Django REST Framework
export const API_BASE_URL = 'http://localhost:8000/api';

// Función helper para hacer peticiones a la API
export async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
    // Aquí puedes agregar el token de autenticación
    // 'Authorization': `Bearer ${getToken()}`,
  };

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Funciones de API para Usuarios
export const usersAPI = {
  getAll: () => apiRequest('/users/'),
  getById: (id: number) => apiRequest(`/users/${id}/`),
  create: (data: any) => apiRequest('/users/', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: any) => apiRequest(`/users/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => apiRequest(`/users/${id}/`, {
    method: 'DELETE',
  }),
};

// Funciones de API para Productos
export const productsAPI = {
  getAll: () => apiRequest('/products/'),
  getById: (id: number) => apiRequest(`/products/${id}/`),
  create: (data: any) => apiRequest('/products/', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: any) => apiRequest(`/products/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => apiRequest(`/products/${id}/`, {
    method: 'DELETE',
  }),
};

// Funciones de API para Empleados
export const employeesAPI = {
  getAll: () => apiRequest('/employees/'),
  getById: (id: number) => apiRequest(`/employees/${id}/`),
  create: (data: any) => apiRequest('/employees/', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: any) => apiRequest(`/employees/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => apiRequest(`/employees/${id}/`, {
    method: 'DELETE',
  }),
};

// Funciones de API para Categorías
export const categoriesAPI = {
  getAll: () => apiRequest('/categories/'),
  getById: (id: number) => apiRequest(`/categories/${id}/`),
  create: (data: any) => apiRequest('/categories/', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: any) => apiRequest(`/categories/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => apiRequest(`/categories/${id}/`, {
    method: 'DELETE',
  }),
};

// Funciones de API para Cargos
export const positionsAPI = {
  getAll: () => apiRequest('/positions/'),
  getById: (id: number) => apiRequest(`/positions/${id}/`),
  create: (data: any) => apiRequest('/positions/', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: any) => apiRequest(`/positions/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => apiRequest(`/positions/${id}/`, {
    method: 'DELETE',
  }),
};

// Funciones de API para Bodegas
export const warehousesAPI = {
  getAll: () => apiRequest('/warehouses/'),
  getById: (id: number) => apiRequest(`/warehouses/${id}/`),
  create: (data: any) => apiRequest('/warehouses/', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: any) => apiRequest(`/warehouses/${id}/`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => apiRequest(`/warehouses/${id}/`, {
    method: 'DELETE',
  }),
};

// Función de autenticación
export const authAPI = {
  login: (username: string, password: string) => apiRequest('/auth/login/', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  }),
  logout: () => apiRequest('/auth/logout/', {
    method: 'POST',
  }),
};
