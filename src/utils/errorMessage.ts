export function getErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (!(error instanceof Error)) return fallback;

  if (
    error.message.startsWith("La API respondió") ||
    error.message.startsWith("Falta configurar")
  ) {
    return error.message;
  }

  return fallback;
}
