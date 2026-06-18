const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export interface AuthUser {
  id: number;
  email: string;
}

async function handle<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { message?: string }).message ?? "Erreur réseau.");
  }
  return data as T;
}

const withCredentials: RequestInit = { credentials: "include" };

export const api = {
  register(email: string, password: string) {
    return fetch(`${API_URL}/api/register`, {
      ...withCredentials,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).then(handle<{ user: AuthUser }>);
  },

  login(email: string, password: string) {
    return fetch(`${API_URL}/api/login`, {
      ...withCredentials,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).then(handle<{ user: AuthUser }>);
  },

  logout() {
    return fetch(`${API_URL}/api/logout`, {
      ...withCredentials,
      method: "POST",
    }).then(handle<{ message: string }>);
  },

  getPublic() {
    return fetch(`${API_URL}/api/public`, withCredentials).then(
      handle<{ message: string; time: string }>
    );
  },

  getMe() {
    return fetch(`${API_URL}/api/me`, withCredentials).then(
      handle<{ message: string; user: { sub: number; email: string } }>
    );
  },
};
