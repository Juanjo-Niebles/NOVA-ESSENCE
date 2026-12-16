import { authkitProxy } from "@workos-inc/authkit-nextjs";

// El "portero" de WorkOS: lee la sesión en cada página (sin bloquear a quien no ha iniciado sesión).
export default authkitProxy();

// Todas las páginas, menos archivos estáticos e imágenes.
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.svg|perfumes/|.*\\.(?:jpg|jpeg|png|svg|webp)$).*)"],
};
