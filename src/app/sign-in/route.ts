import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";

// Botón "Iniciar sesión": manda a la pantalla de WorkOS (Google o correo).
// Con ?volver=/ruta, al terminar regresa a esa página de la tienda (solo rutas propias).
export const GET = async (request: NextRequest) => {
  const volver = request.nextUrl.searchParams.get("volver") ?? "";
  const valida = /^\/(?![/\\])/.test(volver);
  redirect(await getSignInUrl(valida ? { returnTo: volver } : undefined));
};
