export const REGISTERED_USERS_KEY = "stride_registered_users";
export const SESSION_KEY = "stride_session";

export type UserRole = "admin" | "customer";
export type RegisteredUser = { email: string; password: string; name?: string; role?: UserRole };
export type AuthSession = { email: string; name: string; role: UserRole; authenticatedAt: string; rememberMe: boolean };
export type AuthenticationResult =
  | { success: true; user: RegisteredUser }
  | { success: false; reason: "no-registered-users" | "invalid-credentials" };

const demoUsers: RegisteredUser[] = [
  { email: "admin@steps.com", password: "Admin123!", name: "Administrador", role: "admin" },
  { email: "cliente@steps.com", password: "Cliente123!", name: "Cliente STEPS", role: "customer" },
];

function ensureDemoUsers(): RegisteredUser[] {
  const stored = localStorage.getItem(REGISTERED_USERS_KEY);
  if (stored) {
    try {
      const users: unknown = JSON.parse(stored);
      if (Array.isArray(users)) {
        const merged = [...users as RegisteredUser[]];
        demoUsers.forEach((demo) => {
          if (!merged.some((user) => user.email.toLowerCase() === demo.email)) merged.push(demo);
        });
        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(merged));
        return merged;
      }
    } catch { /* Se restauran las cuentas de demostración. */ }
  }
  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(demoUsers));
  return demoUsers;
}

export function getCurrentSession(): AuthSession | null {
  const stored = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY);
  if (!stored) return null;
  try {
    const value = JSON.parse(stored) as Partial<AuthSession>;
    if (typeof value.email !== "string" || typeof value.name !== "string") return null;
    return { email: value.email, name: value.name, role: value.role === "admin" ? "admin" : "customer", authenticatedAt: value.authenticatedAt ?? "", rememberMe: Boolean(value.rememberMe) };
  } catch { return null; }
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}

export function authenticate(email: string, password: string): AuthenticationResult {
  const users = ensureDemoUsers();
  const user = users.find((item) => item.email.trim().toLowerCase() === email.trim().toLowerCase() && item.password === password);
  return user ? { success: true, user } : { success: false, reason: "invalid-credentials" };
}

export function saveSession(user: RegisteredUser, rememberMe: boolean): void {
  const session: AuthSession = { email: user.email, name: user.name?.trim() || user.email, role: user.role === "admin" ? "admin" : "customer", authenticatedAt: new Date().toISOString(), rememberMe };
  const storage = rememberMe ? localStorage : sessionStorage;
  const other = rememberMe ? sessionStorage : localStorage;
  other.removeItem(SESSION_KEY);
  storage.setItem(SESSION_KEY, JSON.stringify(session));
}
