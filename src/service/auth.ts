export const REGISTERED_USERS_KEY = "stride_registered_users";
export const SESSION_KEY = "stride_session";

export type RegisteredUser = {
  email: string;
  password: string;
  name?: string;
};

export type AuthSession = {
  email: string;
  name: string;
  authenticatedAt: string;
  rememberMe: boolean;
};

export type AuthenticationResult =
  | { success: true; user: RegisteredUser }
  | { success: false; reason: "no-registered-users" | "invalid-credentials" };

function isRegisteredUser(value: unknown): value is RegisteredUser {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const user = value as Record<string, unknown>;
  return (
    typeof user.email === "string" &&
    typeof user.password === "string" &&
    (user.name === undefined || typeof user.name === "string")
  );
}

function isAuthSession(value: unknown): value is AuthSession {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const session = value as Record<string, unknown>;
  return (
    typeof session.email === "string" &&
    typeof session.name === "string" &&
    typeof session.authenticatedAt === "string" &&
    typeof session.rememberMe === "boolean"
  );
}

export function getCurrentSession(): AuthSession | null {
  const storedSession =
    localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY);
  if (storedSession === null) {
    return null;
  }

  try {
    const parsedSession: unknown = JSON.parse(storedSession);
    return isAuthSession(parsedSession) ? parsedSession : null;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    throw new Error(
      "No se pudo cerrar la sesión. Revisá el almacenamiento del navegador.",
    );
  }
}

export function authenticate(
  email: string,
  password: string,
): AuthenticationResult {
  let storedUsers: string | null;
  try {
    storedUsers = localStorage.getItem(REGISTERED_USERS_KEY);
  } catch {
    throw new Error(
      "No se pudo acceder a las cuentas guardadas. Revisá el almacenamiento del navegador.",
    );
  }

  if (storedUsers === null) {
    return { success: false, reason: "no-registered-users" };
  }

  let parsedUsers: unknown;
  try {
    parsedUsers = JSON.parse(storedUsers);
  } catch {
    throw new Error("No se pudieron leer las cuentas guardadas.");
  }

  if (!Array.isArray(parsedUsers) || !parsedUsers.every(isRegisteredUser)) {
    throw new Error("El formato de las cuentas guardadas no es válido.");
  }

  if (parsedUsers.length === 0) {
    return { success: false, reason: "no-registered-users" };
  }

  const user = parsedUsers.find(
    (registeredUser) =>
      registeredUser.email.trim().toLowerCase() === email.trim().toLowerCase() &&
      registeredUser.password === password,
  );

  return user
    ? { success: true, user }
    : { success: false, reason: "invalid-credentials" };
}

export function saveSession(
  user: RegisteredUser,
  rememberMe: boolean,
): void {
  const session: AuthSession = {
    email: user.email,
    name: user.name?.trim() || user.email,
    authenticatedAt: new Date().toISOString(),
    rememberMe,
  };

  const storage = rememberMe ? localStorage : sessionStorage;
  const otherStorage = rememberMe ? sessionStorage : localStorage;
  try {
    otherStorage.removeItem(SESSION_KEY);
    storage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    throw new Error(
      "No se pudo guardar la sesión. Revisá el almacenamiento del navegador.",
    );
  }
}
