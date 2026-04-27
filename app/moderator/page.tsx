"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { getModeratorBoard } from "../lib/authService";

export default function ModeratorPage() {
  const { user, loading, isModerator } = useAuth();
  const router = useRouter();
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.push("/login");
      return;
    }
    if (!isModerator()) {
      router.push("/");
      return;
    }
    getModeratorBoard(user.accessToken)
      .then(setContent)
      .catch(() => setError("No se pudo cargar el contenido del panel."));
  }, [user, loading, router, isModerator]);

  if (loading || !user) return null;

  return (
    <main className="flex flex-1 bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto w-full space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center">
              <span className="text-lg">⚙️</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Panel de Moderador
              </h1>
              <p className="text-xs text-yellow-600 font-medium">
                Acceso restringido — ROLE_MODERATOR
              </p>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100 text-sm text-gray-700">
            {error ? (
              <p className="text-red-500">{error}</p>
            ) : (
              <p>{content}</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
