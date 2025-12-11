"use client";

import { useForm } from "react-hook-form";
import { Package, Warehouse } from "lucide-react";
import { login as apiLogin } from "../utils/django-rest-framework-api";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export function Login() {
  const [loginError, setLoginError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    reset 
  } = useForm();

  const onSubmitF = handleSubmit(async (data) => {
    try {
      setLoginError(null);

      console.log("Datos enviados al login:", data);
      const res = await apiLogin(data);
      console.log("Login response:", res);

      // ✅ SI EL LOGIN ES CORRECTO
      if (res.status === 200) {
        // Extraer información del usuario de la respuesta
        const userData = res.data;
        
        // Crear objeto de usuario con los datos necesarios
        const userObject = {
          id: userData.user?.id || userData.id,
          username: userData.user?.username || userData.username,
          email: userData.user?.email || userData.email,
          is_staff: userData.user?.is_staff || userData.is_staff || false,
        };

        console.log("Usuario autenticado:", userObject);

        // Guardar en el contexto
        login(userObject);

        // Limpiar formulario
        reset();

        // Redirigir según rol
        if (userObject.is_staff) {
          navigate("/admin");
        } else {
          navigate("/home");
        }
      }

    } catch (error) {
      console.error("Error de login:", error);

      // ✅ ERROR DE CREDENCIALES INCORRECTAS
      if (error.response?.status === 400 || error.response?.status === 401) {
        setLoginError("Usuario o contraseña incorrectos");
      } else {
        setLoginError("Error al conectar con el servidor");
      }
    }
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">

        {/* LOGO */}
        <div className="flex items-center justify-center mb-8">
          <div className="relative">
            <Warehouse className="size-16 text-blue-600" />
            <Package className="size-8 text-indigo-600 absolute -bottom-1 -right-1" />
          </div>
        </div>

        <h1 className="text-center text-gray-800 mb-2">
          Sistema de Gestión de Inventario
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Ingrese sus credenciales para continuar
        </p>

        <form onSubmit={onSubmitF} className="space-y-6">


          {/* ❌ ERROR LOGIN */}
          {loginError && (
            <span className="text-red-600 block text-center font-semibold">
              {loginError}
            </span>
          )}

          {/* USERNAME */}
          <div>
            <label className="block text-gray-700 mb-2">
              Usuario
            </label>
            <input
              type="text"
              placeholder="Ingrese su usuario"
              {...register("username", { required: true })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.username && (
              <span className="text-red-600 text-sm">
                Este campo es obligatorio
              </span>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-gray-700 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="Ingrese su contraseña"
              {...register("password", { required: true })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.password && (
              <span className="text-red-600 text-sm">
                Este campo es obligatorio
              </span>
            )}
          </div>

          {/* BOTÓN */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Iniciar Sesión
          </button>
        </form>

      </div>
    </div>
  );
}
