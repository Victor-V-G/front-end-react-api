"use client";

import { useForm } from "react-hook-form";
import { Package, Warehouse } from "lucide-react";
import { login as apiLogin, getCurrentUser } from "../utils/django-rest-framework-api";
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

      console.log("📝 Form data received:", data);
      console.log("📝 Sending to: http://localhost:8000/api/token/");
      console.log("📝 Payload:", JSON.stringify(data));
      
      const resLogin = await apiLogin(data);
      console.log("✅ Login response:", resLogin);

      // ✅ SI EL LOGIN ES CORRECTO - Obtener tokens
      if (resLogin.status === 200) {
        const { access, refresh } = resLogin.data;

        // Guardar tokens temporalmente para hacer el siguiente request
        localStorage.setItem("access_token", access);
        localStorage.setItem("refresh_token", refresh);

        // Intentar obtener datos del usuario actual; si falla, usar el token como fallback
        let userObject = null;
        try {
          const resUser = await getCurrentUser();
          console.log("User response:", resUser);

          // La API puede retornar un array o un objeto
          const usuariosData = resUser.data;
          const userData = Array.isArray(usuariosData) ? usuariosData[0] : usuariosData;

          if (userData && (userData.id || userData.IdUsuarios)) {
            userObject = {
              id: userData.id || userData.IdUsuarios,
              username: userData.Username || userData.username,
              email: userData.CorreoElectronico || userData.email || "",
              is_staff: userData.Cargo && userData.Cargo.TipoDeCargo === "Administrador",
              cargo: userData.Cargo?.TipoDeCargo,
              empleado: userData.Empleado,
            };
          }
        } catch (err) {
          console.warn("/me/ fallo o no tiene registro Usuarios; aplicando fallback desde token", err);
          // Decodificar el payload del JWT como fallback para obtener user_id
          try {
            const parseJwt = (token) => {
              const base64Url = token.split('.')[1];
              const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
              const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
              }).join(''));
              return JSON.parse(jsonPayload);
            };

            const payload = parseJwt(access);
            const username = payload.username || data.username || "";
            
            userObject = {
              id: payload.user_id || payload.userId || null,
              username: username,
              email: payload.email || "",
              is_staff: username === "Admin" || payload.is_staff || false,
            };
            
            console.log("Datos del usuario obtenidos del JWT:", userObject);
          } catch (decodeErr) {
            console.error('No se pudo decodificar el token para obtener user id', decodeErr);
          }
        }

        if (!userObject || !userObject.id) {
          throw new Error("No se pudieron obtener los datos del usuario");
        }

        console.log("Usuario autenticado:", userObject);

        // Guardar en el contexto
        login(userObject, access, refresh);

        // Limpiar formulario
        reset();

        // Redirigir según rol
        // Si el usuario es "Admin", siempre va al admin home
        if (userObject.username === "Admin") {
          navigate("/admin/inicio");
        } else if (userObject.is_staff) {
          navigate("/admin/inicio");
        } else {
          navigate("/home/inicio");
        }
      }

    } catch (error) {
      console.error("Error de login:", error);

      // Limpiar tokens si hay error
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");

      // ✅ ERROR DE CREDENCIALES INCORRECTAS
      if (error.response?.status === 400 || error.response?.status === 401) {
        setLoginError("Usuario o contraseña incorrectos");
      } else if (error.response?.status === 403) {
        console.error("❌ Detalles del 403:", error.response?.data);
        setLoginError("El usuario no tiene permisos suficientes. Asegúrate de que tenga un Cargo asignado.");
      } else {
        setLoginError("Error al conectar con el servidor o al obtener datos del usuario");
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
