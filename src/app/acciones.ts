"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { nombreCompleto, perfumes, precioDecant } from "@/content/producto";
import { supabaseDe } from "@/lib/supabase";

// Acciones del servidor: leen y guardan en Supabase SIEMPRE a nombre de quien inició sesión (WorkOS).

const existe = (id: string) => perfumes.some((p) => p.id === id);

/** Favoritos de la persona. null si no ha iniciado sesión. */
export async function obtenerFavoritos(): Promise<string[] | null> {
  const { user, accessToken } = await withAuth();
  if (!user) return null;
  const { data, error } = await supabaseDe(accessToken!)
    .from("favoritos")
    .select("perfume_id")
    .eq("user_id", user.id)
    .order("created_at");
  if (error) throw new Error("No pudimos cargar tus favoritos");
  return data.map((f) => f.perfume_id);
}

/** Guarda varios favoritos (por ejemplo, los que tenía antes de iniciar sesión). */
export async function guardarFavoritos(ids: string[]): Promise<void> {
  const { user, accessToken } = await withAuth();
  if (!user) return;
  const validos = [...new Set(ids)].filter(existe).slice(0, 50);
  if (validos.length === 0) return;
  const { error } = await supabaseDe(accessToken!)
    .from("favoritos")
    .upsert(validos.map((perfume_id) => ({ user_id: user.id, perfume_id })), { onConflict: "user_id,perfume_id", ignoreDuplicates: true });
  if (error) throw new Error("No pudimos guardar tus favoritos");
}

/** Guarda o quita un favorito. */
export async function cambiarFavorito(perfumeId: string, guardar: boolean): Promise<void> {
  const { user, accessToken } = await withAuth();
  if (!user || !existe(perfumeId)) return;
  const db = supabaseDe(accessToken!).from("favoritos");
  const { error } = guardar
    ? await db.upsert({ user_id: user.id, perfume_id: perfumeId }, { onConflict: "user_id,perfume_id", ignoreDuplicates: true })
    : await db.delete().eq("user_id", user.id).eq("perfume_id", perfumeId);
  if (error) throw new Error("No pudimos actualizar tus favoritos");
}

type ItemPedido = { id: string; variante: string; cantidad: number };

/** Guarda TODOS los pedidos: con sesión, a nombre de la persona; sin sesión, sin dueño.
 *  Los precios se calculan aquí con el catálogo (no se confía en lo que manda el navegador). */
export async function guardarPedido(items: ItemPedido[], entrega: { direccion: string; infoExtra?: string }): Promise<boolean> {
  const { user, accessToken } = await withAuth();
  const direccion = String(entrega?.direccion ?? "").trim().slice(0, 200);
  const info_extra = String(entrega?.infoExtra ?? "").trim().slice(0, 200) || null;
  if (direccion.length < 5) return false;

  const limpios = items.slice(0, 30).flatMap((i) => {
    const p = perfumes.find((x) => x.id === i.id);
    const cantidad = Math.floor(Number(i.cantidad));
    const m = /^(Botella|Decant) (\d+) ML$/.exec(i.variante);
    if (!p || !m || !(cantidad >= 1 && cantidad <= 20)) return [];
    const ml = Number(m[2]);
    const unitario = m[1] === "Botella" ? (ml === p.ml ? p.precio : null) : [3, 5, 10].includes(ml) ? precioDecant(p, ml) : null;
    if (unitario === null) return [];
    return [{ perfume_id: p.id, perfume: nombreCompleto(p), variante: i.variante, cantidad, precio: unitario }];
  });
  if (limpios.length === 0) return false;

  const total = limpios.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const { error } = user
    ? await supabaseDe(accessToken).from("pedidos").insert({ user_id: user.id, items: limpios, total, direccion, info_extra })
    : await supabaseDe().from("pedidos").insert({ items: limpios, total, direccion, info_extra });
  if (error) throw new Error("No pudimos guardar tu pedido");
  return true;
}
