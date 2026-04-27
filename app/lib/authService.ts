const API_URL = "http://localhost:3000/api";

export interface UserData {
  id: number;
  username: string;
  email: string;
  roles: string[];
  accessToken: string;
}

export const login = async (
  username: string,
  password: string
): Promise<UserData> => {
  const response = await fetch(`${API_URL}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Error al iniciar sesión");
  }
  return data;
};

export const register = async (
  username: string,
  email: string,
  password: string
): Promise<{ message: string }> => {
  const response = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Error al registrarse");
  }
  return data;
};

export const getPublicContent = async (): Promise<string> => {
  const response = await fetch(`${API_URL}/users/all`);
  if (!response.ok) throw new Error("Error al obtener contenido");
  return response.text();
};

export const getUserBoard = async (token: string): Promise<string> => {
  const response = await fetch(`${API_URL}/users/user`, {
    headers: { "x-access-token": token },
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.message || "Acceso denegado");
  }
  return response.text();
};

export const getAdminBoard = async (token: string): Promise<string> => {
  const response = await fetch(`${API_URL}/users/admin`, {
    headers: { "x-access-token": token },
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.message || "Acceso denegado");
  }
  return response.text();
};

export const getModeratorBoard = async (token: string): Promise<string> => {
  const response = await fetch(`${API_URL}/users/mod`, {
    headers: { "x-access-token": token },
  });
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.message || "Acceso denegado");
  }
  return response.text();
};
