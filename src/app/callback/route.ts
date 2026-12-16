import { handleAuth } from "@workos-inc/authkit-nextjs";

// WorkOS devuelve a la persona aquí después de iniciar sesión; luego la llevamos a su cuenta.
export const GET = handleAuth({ returnPathname: "/mi-cuenta" });
