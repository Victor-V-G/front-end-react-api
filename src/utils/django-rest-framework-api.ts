import axios from 'axios'

export const getAllEmpleado = () => {
    return axios.get('http://localhost:8000/empleado/api/v1/empleado/')
}