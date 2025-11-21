export const TOKEN_KEY = "token";
export const ROLE_KEY = "role";

export function setAuth(token: string, role: "user" | "admin") {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(ROLE_KEY, role);
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ROLE_KEY);
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getRole(): "user" | "admin" | null {
  return localStorage.getItem(ROLE_KEY) as any;
}
