import axios from 'axios'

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
