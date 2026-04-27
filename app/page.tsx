"use client";

import Link from "next/link";
import { useAuth } from "./context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <main className="flex flex-1 items-center justify-center bg-gray-50 py-16 px-4">
      <div className="max-w-2xl w-full text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-100 mb-2">
          <span className="text-3xl">🔐</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 leading-tight">
          Bienvenido a <span className="text-indigo-600">AuthApp</span>
        </h1>
        <p className="text-lg text-gray-500">
          {user
            ? `Hola, ${user.username}. Accede a las secciones disponibles desde la barra de navegación.`
            : "Sistema de autenticación con roles. Inicia sesión o regístrate para continuar."}
        </p>

        {!user && (
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/login"
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              className="px-6 py-3 border-2 border-indigo-600 text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 transition-colors"
            >
              Registrarse
            </Link>
          </div>
        )}

        {user && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-left">
            <Link
              href="/profile"
              className="p-4 bg-white rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-sm transition-all"
            >
              <p className="text-lg mb-1">👤</p>
              <p className="font-semibold text-gray-700">Mi Perfil</p>
              <p className="text-xs text-gray-400">Ver información y tablero</p>
            </Link>
            {user.roles.includes("ROLE_MODERATOR") && (
              <Link
                href="/moderator"
                className="p-4 bg-white rounded-xl border border-gray-200 hover:border-yellow-300 hover:shadow-sm transition-all"
              >
                <p className="text-lg mb-1">⚙️</p>
                <p className="font-semibold text-gray-700">Moderador</p>
                <p className="text-xs text-gray-400">Panel de moderación</p>
              </Link>
            )}
            {user.roles.includes("ROLE_ADMIN") && (
              <Link
                href="/admin"
                className="p-4 bg-white rounded-xl border border-gray-200 hover:border-red-300 hover:shadow-sm transition-all"
              >
                <p className="text-lg mb-1">🛡️</p>
                <p className="font-semibold text-gray-700">Administrador</p>
                <p className="text-xs text-gray-400">Panel de administración</p>
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
