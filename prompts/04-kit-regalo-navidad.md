## Prompt del coding agent · Diapositiva "Kit Regalo Navidad" (3 decants)

**P · Persona:** Actúa como diseñador de campañas de Navidad para tiendas de perfumes de lujo, experto en promociones que se entienden en un segundo.

**I · Instrucciones:** agrega una **cuarta diapositiva** al carrusel navideño de la portada (`src/components/Portada.tsx`, estilos en `src/app/globals.css`):
1. **Fondo:** foto navideña gratuita de Unsplash con cajas de regalo rojas y doradas (revisa que cargue y que no tenga logos de otras marcas).
2. **Textos:**
   - Etiqueta pequeña: "Promo Navidad".
   - Título: "Kit Regalo: 3 decants".
   - Detalle: "3 decants de 5 ML a elección" y el precio **$99.000**, con el precio anterior **$120.000** tachado.
   - Frase: "El regalo perfecto para que prueben tres fragancias antes de elegir la suya".
3. **Imagen:** en la tarjeta blanca, una foto de frascos pequeños de muestra (decants), igual que el frasco de las otras diapositivas.
4. **Botones:** "Pedir kit por WhatsApp", que abre WhatsApp con el mensaje "Hola NOVA ESSENCE, quiero el Kit Regalo Navidad de 3 decants de 5 ML ($99.000). Los perfumes que elijo son: …", y "Ver perfumes", que baja a "Más vendidos".
5. Guarda el precio del kit en `src/content/producto.ts` (por ejemplo `kitRegalo: { precio: 99000, antes: 120000 }`) para poder cambiarlo fácil.

**D · Destinatario:** personas que buscan un regalo de Navidad y no saben qué perfume le gusta a quien lo recibe; casi todas entran desde el celular.

**L · Límites:**
- No cambies las otras 3 diapositivas (Sauvage, Chanel N°5 y Valentino), ni el resto de la página, los colores, el logo, los perfumes ni sus precios.
- El precio del kit es de ejemplo: márcalo con un comentario para cambiarlo por el real.
- Que se vea bien en celular, con la misma altura de portada (unos 420 px en celular).
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT".

**E · Estructura y cómo sabremos que quedó:**
- En el link de Vercel, la portada tiene 4 puntos; el cuarto muestra "Kit Regalo: 3 decants" con $99.000 y $120.000 tachado.
- El botón "Pedir kit por WhatsApp" abre WhatsApp con el mensaje ya escrito.
- En el celular se ve completa y nada se sale de la pantalla.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

## Siguientes pasos
- Prompt 05 · Páginas de Envíos, Cambios y devoluciones y Preguntas frecuentes; cambiar "Pago seguro: Tarjeta, PSE" por lo que es real (contra entrega o WhatsApp); esconder Instagram, TikTok y Facebook hasta tener los links.
- En enero: volver a la portada normal y quitar la promo.
- Capa 2 · "Mi cuenta" con login de Google (`/capa-2-cuentas`).
