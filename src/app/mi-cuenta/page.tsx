import type { Metadata } from "next";
import { Suspense } from "react";
import { signOut, withAuth } from "@workos-inc/authkit-nextjs";
import MisFavoritos from "@/components/MisFavoritos";
import { precio } from "@/content/producto";
import { pedidosDe } from "@/lib/pedidos";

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
  const { user, accessToken } = await withAuth({ ensureSignedIn: true });
  const nombre = user.firstName || user.email.split("@")[0];
  // Si la base de datos falla, la página sigue funcionando y avisa.
  const pedidos = await pedidosDe(user.id, accessToken).catch(() => null);
  const fecha = (iso: string) =>
    new Date(iso).toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Bogota" });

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
        {pedidos === null ? (
          <p className="cuenta-vacio">No pudimos cargar tus pedidos en este momento. Intenta de nuevo en un rato.</p>
        ) : pedidos.length === 0 ? (
          <p className="cuenta-vacio">Aún no tienes pedidos. Cuando finalices uno por WhatsApp con tu sesión iniciada, aparecerá aquí.</p>
        ) : (
          <ul className="pedidos">
            {pedidos.map((p) => (
              <li key={p.id} className="pedido">
                <div className="pedido-top">
                  <span>Pedido #{p.id} · {fecha(p.created_at)}</span>
                  <span className={`estado estado-${p.estado}`}>{p.estado}</span>
                </div>
                <ul className="pedido-items">
                  {p.items.map((i, k) => (
                    <li key={k}>{i.cantidad} × {i.perfume} <em>({i.variante})</em> · {precio(i.precio * i.cantidad)}</li>
                  ))}
                </ul>
                {p.direccion && (
                  <p className="pedido-dir">Entrega: {p.direccion}{p.info_extra ? ` · ${p.info_extra}` : ""}</p>
                )}
                <div className="pedido-total">Total: <b>{precio(p.total)}</b></div>
              </li>
            ))}
          </ul>
        )}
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
