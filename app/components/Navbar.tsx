"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, isAdmin, isModerator } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const linkClass = (href: string) =>
    `text-sm font-medium transition-colors hover:text-indigo-200 ${
      pathname === href ? "text-white underline underline-offset-4" : "text-indigo-100"
    }`;

  return (
    <nav className="bg-indigo-700 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-white">
          AuthApp
        </Link>

        <div className="flex items-center gap-5">
          <Link href="/" className={linkClass("/")}>
            Inicio
          </Link>

          {/* Enlace visible para todos los usuarios autenticados */}
          {user && (
            <Link href="/profile" className={linkClass("/profile")}>
              Mi Perfil
            </Link>
          )}

          {/* Visible solo para moderadores */}
          {user && isModerator() && (
            <Link href="/moderator" className={linkClass("/moderator")}>
              Moderador
            </Link>
          )}

          {/* Visible solo para administradores */}
          {user && isAdmin() && (
            <Link href="/admin" className={linkClass("/admin")}>
              Administrador
            </Link>
          )}

          {/* Botones de sesión */}
          {!user ? (
            <div className="flex items-center gap-3">
              <Link href="/login" className={linkClass("/login")}>
                Iniciar sesión
              </Link>
              <Link
                href="/register"
                className="bg-white text-indigo-700 text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-indigo-100 transition-colors"
              >
                Registrarse
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-indigo-200 text-sm hidden sm:block">
                {user.username}
              </span>
              <button
                onClick={handleLogout}
                className="bg-white text-indigo-700 text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-indigo-100 transition-colors"
              >
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
