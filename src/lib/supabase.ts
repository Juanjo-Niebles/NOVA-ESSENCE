import "server-only";
import { createClient } from "@supabase/supabase-js";

// Conexión a Supabase con la llave PÚBLICA + el pase de WorkOS de quien inició sesión.
// Supabase confía en el pase de WorkOS (Third-party Auth) y el candado de cada tabla (RLS)
// solo deja ver y guardar las filas de esa persona. No hay llave secreta.
// Sin pase (quien compra sin cuenta), Supabase solo le deja crear pedidos sin dueño.
export function supabaseDe(pase?: string) {
  const url = process.env.SUPABASE_URL;
  const clave = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !clave) throw new Error("Faltan SUPABASE_URL o SUPABASE_PUBLISHABLE_KEY en las variables de entorno.");
  return createClient(url, clave, {
    ...(pase ? { accessToken: async () => pase } : {}),
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
