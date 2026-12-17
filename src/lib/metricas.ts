import posthog from "posthog-js";

// Eventos propios de NOVA ESSENCE. Solo datos del producto, nunca datos de la persona.
type Eventos = {
  perfume_visto: { perfume_id: string; perfume: string };
  agregado_al_carrito: { perfume_id: string; perfume: string; tipo: "decant" | "botella"; ml: number; cantidad: number };
  pedido_creado: { total: number; productos: number; decants: number; botellas: number; con_cuenta: boolean };
};

export function medir<E extends keyof Eventos>(evento: E, datos: Eventos[E]) {
  try {
    posthog.capture(evento, datos);
  } catch {
    // Si PostHog falla, la tienda sigue funcionando igual.
  }
}

/** "Decant 5 ML" → { tipo: "decant", ml: 5 } */
export function tipoDe(variante: string) {
  const m = variante.match(/^(Botella|Decant) (\d+) ML$/);
  return { tipo: (m?.[1] === "Decant" ? "decant" : "botella") as "decant" | "botella", ml: Number(m?.[2] ?? 0) };
}
