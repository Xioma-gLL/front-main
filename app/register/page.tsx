"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};

    if (!form.username.trim()) {
      errs.username = "El nombre de usuario es requerido.";
    } else if (form.username.length < 3 || form.username.length > 20) {
      errs.username = "Debe tener entre 3 y 20 caracteres.";
    }

    if (!form.email.trim()) {
      errs.email = "El correo electrónico es requerido.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Ingresa un correo electrónico válido.";
    }

    if (!form.password) {
      errs.password = "La contraseña es requerida.";
    } else if (form.password.length < 6 || form.password.length > 40) {
      errs.password = "Debe tener entre 6 y 40 caracteres.";
    }

    if (!form.confirmPassword) {
      errs.confirmPassword = "Confirma tu contraseña.";
    } else if (form.password !== form.confirmPassword) {
      errs.confirmPassword = "Las contraseñas no coinciden.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    setSuccess("");
    if (!validate()) return;
    setLoading(true);
    try {
      await register(form.username, form.email, form.password);
      setSuccess("¡Registro exitoso! Redirigiendo al inicio de sesión...");
      setTimeout(() => router.push("/login"), 2000);
    } catch (err: unknown) {
      setServerError(
        err instanceof Error ? err.message : "Error inesperado al registrarse"
      );
    } finally {
      setLoading(false);
    }
  };

  const field = (
    id: keyof typeof form,
    label: string,
    type: string,
    placeholder: string
  ) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        value={form[id]}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
          errors[id] ? "border-red-400 bg-red-50" : "border-gray-300"
        }`}
        placeholder={placeholder}
      />
      {errors[id] && (
        <p className="mt-1 text-xs text-red-500">{errors[id]}</p>
      )}
    </div>
  );

  return (
    <main className="flex flex-1 items-center justify-center bg-gray-50 py-16 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          Crear Cuenta
        </h1>
        <p className="text-center text-sm text-gray-500 mb-6">
          Completa el formulario para registrarte
        </p>

        {serverError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {serverError}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {field("username", "Nombre de usuario", "text", "3–20 caracteres")}
          {field("email", "Correo electrónico", "email", "ejemplo@correo.com")}
          {field("password", "Contraseña", "password", "6–40 caracteres")}
          {field(
            "confirmPassword",
            "Confirmar contraseña",
            "password",
            "Repite tu contraseña"
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Registrando..." : "Registrarse"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          ¿Ya tienes cuenta?{" "}
          <Link
            href="/login"
            className="text-indigo-600 font-medium hover:underline"
          >
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  );
}
