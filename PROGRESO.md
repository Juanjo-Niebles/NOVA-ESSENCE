# Progreso del producto

Las skills de cada capa actualizan este archivo. Escribe `/mi-progreso` para ver dónde vas.

- [x] Capa 0 · La idea — `/ficha-de-producto`
- [x] Capa 1 · Mi producto en internet — `/capa-1-mi-landing`
- [x] Capa 2 · Cuentas de usuario (WorkOS) — `/capa-2-cuentas`
- [x] Pantalla principal (tiempo de producto) — `/coding-agent`
- [x] Capa 3 · Datos reales (Supabase) — `/capa-3-datos`
- [x] Capa 4 · Métricas (PostHog) — `/capa-4-metricas`
- [ ] Capa 5 · Agente de voz (ElevenLabs) — `/capa-5-voz`
- [ ] Pitch — `/pitch`

## Link publicado

https://nova-essence.vercel.app

## Prompts

Cada idea pasa por `/coding-agent` y su prompt queda en la carpeta `prompts/`.

## Notas

- Tienda publicada en Vercel (proyecto `nova-essence`). WhatsApp real listo (310 777 0495). Faltan los precios reales en `src/content/producto.ts`.
- Ficha del producto lista (FICHA.md).
- Capa 2: login con WorkOS (Google o correo) en modo sin llave secreta, ambiente Staging de WorkOS. Página privada /mi-cuenta con favoritos.
- Capa 3: Supabase (proyecto nova-essence, São Paulo) con tablas pedidos y favoritos. Sin llave secreta: Supabase confía en el pase de WorkOS (Third-Party Auth) y cada tabla tiene candado por persona (RLS). Todos los pedidos se guardan al tocar "Finalizar pedido por WhatsApp": con sesión, a nombre de la persona (se ven en Mi cuenta); sin sesión, sin dueño (solo se pueden crear, no leer). No se guardan nombre ni celular.
- Capa 4: PostHog cuenta visitas y clics, más 3 eventos propios: perfume_visto, agregado_al_carrito (decant o botella) y pedido_creado. Sin datos personales: textos y enlaces enmascarados y sin grabaciones de pantalla. Panel "NOVA ESSENCE · Tienda" en PostHog con 4 gráficas.
