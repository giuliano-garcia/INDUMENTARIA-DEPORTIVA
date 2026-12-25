const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

export async function get<T>(path: string): Promise<T> {
  if (!apiBaseUrl) {
    throw new Error("Falta configurar VITE_API_BASE_URL para usar la API.");
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`La API respondió con el estado ${response.status}.`);
  }

  return (await response.json()) as T;
}
