/** Enlace a "Iniciar sesión" que, al terminar, devuelve a la persona a donde estaba. */
export function urlIngreso(volver: string) {
  return `/sign-in?volver=${encodeURIComponent(volver)}`;
}
