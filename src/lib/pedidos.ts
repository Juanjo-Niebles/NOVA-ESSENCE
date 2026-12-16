import "server-only";
import { supabaseDe } from "./supabase";

export type Pedido = {
  id: number;
  items: { perfume: string; variante: string; cantidad: number; precio: number }[];
  total: number;
  estado: string;
  direccion: string | null;
  info_extra: string | null;
  created_at: string;
};

/** Pedidos de una persona, del más nuevo al más viejo. */
export async function pedidosDe(userId: string, pase: string): Promise<Pedido[]> {
  const { data, error } = await supabaseDe(pase)
    .from("pedidos")
    .select("id, items, total, estado, created_at, direccion, info_extra")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(30);
  if (error) throw new Error("No pudimos cargar tus pedidos");
  return data as Pedido[];
}
