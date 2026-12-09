export function errorMessages(error) {
  const message = error.response?.data?.message ?? error.response?.data?.error;
  if (Array.isArray(message)) return message;
  return [message || "No se pudo completar la solicitud. Intenta de nuevo."];
}
