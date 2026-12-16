import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

// Botón "Iniciar sesión": manda a la pantalla de WorkOS (Google o correo).
export const GET = async () => {
  redirect(await getSignInUrl());
};
