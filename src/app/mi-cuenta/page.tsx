import type { Metadata } from "next";
import { Suspense } from "react";
import { signOut, withAuth } from "@workos-inc/authkit-nextjs";
import MisFavoritos from "@/components/MisFavoritos";

export const metadata: Metadata = { title: "Mi cuenta · NOVA ESSENCE" };

// Página privada: solo se ve con la sesión iniciada.
export default function MiCuenta() {
  return (
    <main className="section">
      <div className="wrap cuenta">
        <Suspense fallback={<p className="cuenta-cargando">Cargando tu cuenta…</p>}>
          <Contenido />
        </Suspense>
      </div>
    </main>
  );
}

async function Contenido() {
  // Si no ha iniciado sesión, WorkOS lo manda a entrar primero.
  const { user } = await withAuth({ ensureSignedIn: true });
  const nombre = user.firstName || user.email.split("@")[0];

  return (
    <>
      <div className="eyebrow">Mi cuenta</div>
      <h1 className="cuenta-titulo">Hola, {nombre}</h1>
      <p className="cuenta-correo">{user.email}</p>

      <section className="cuenta-bloque">
        <h2>Mis favoritos</h2>
        <MisFavoritos />
      </section>

      <section className="cuenta-bloque">
        <h2>Mis pedidos</h2>
        <p className="cuenta-vacio">Muy pronto verás aquí tus pedidos. Por ahora los pedidos llegan por WhatsApp.</p>
      </section>

      <form
        action={async () => {
          "use server";
          // Vuelve a la página de inicio del mismo sitio (local o Vercel).
          await signOut({ returnTo: new URL("/", process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI).origin });
        }}
      >
        <button type="submit" className="btn">Cerrar sesión</button>
      </form>
    </>
  );
}
