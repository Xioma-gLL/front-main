"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { getUserBoard } from "../lib/authService";

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [boardContent, setBoardContent] = useState("");
  const [boardError, setBoardError] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }
    if (user) {
      getUserBoard(user.accessToken)
        .then(setBoardContent)
        .catch(() =>
          setBoardError("No se pudo cargar el contenido del tablero.")
        );
    }
  }, [user, loading, router]);

  if (loading || !user) return null;

  const roleBadgeColor: Record<string, string> = {
    ROLE_ADMIN: "bg-red-100 text-red-700",
    ROLE_MODERATOR: "bg-yellow-100 text-yellow-700",
    ROLE_USER: "bg-indigo-100 text-indigo-700",
  };

  return (
    <main className="flex flex-1 bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto w-full space-y-6">
        {/* Información de perfil */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xl font-bold uppercase">
              {user.username.charAt(0)}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                {user.username}
              </h1>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">
                ID de usuario
              </p>
              <p className="font-medium text-gray-700">{user.id}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">
                Roles asignados
              </p>
              <div className="flex flex-wrap gap-2">
                {user.roles.map((role) => (
                  <span
                    key={role}
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      roleBadgeColor[role] ?? "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contenido del tablero */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            Tablero de Usuario
          </h2>
          {boardError ? (
            <p className="text-red-500 text-sm">{boardError}</p>
          ) : (
            <p className="text-gray-600 text-sm">{boardContent}</p>
          )}
        </div>
      </div>
    </main>
  );
}
