## Prompt del coding agent · Portada navideña con perfumes conocidos

**P · Persona:** Actúa como diseñador de tiendas de perfumes de lujo, experto en campañas de temporada (Navidad) que venden sin perder la elegancia de la marca.

**I · Instrucciones:** cambia solo el carrusel de la portada (`src/components/Portada.tsx` y sus estilos en `src/app/globals.css`):
1. **3 diapositivas, una por perfume:** Dior Sauvage, Chanel N°5 y Valentino Uomo Born in Roma Intense (los tres ya están en `src/content/producto.ts`).
2. **Fondo navideño en cada diapositiva:** una foto gratuita de Unsplash con luces cálidas desenfocadas, ramas de pino, cintas rojas y detalles dorados. Revisa que cada foto cargue y que no tenga logos de otras marcas.
3. **El frasco encima del fondo:** usa la foto del perfume del catálogo (la misma de su ficha). Ponla al lado derecho (en celular, abajo o más pequeña) dentro de una tarjeta blanca con bordes redondeados y sombra suave, para que las fotos con fondo blanco se vean bien sobre el fondo oscuro.
4. **Textos:**
   - Etiqueta pequeña: "Edición Navidad".
   - Título: "Regala una esencia esta Navidad" (en las 3 diapositivas, o uno distinto por perfume si queda mejor, por ejemplo "Un clásico bajo el árbol").
   - Debajo, el nombre y el precio del perfume de esa diapositiva, y una frase corta: "Pruébalo primero en decant o regálalo en botella".
5. **Botones:** "Ver [nombre del perfume]" (abre su ficha) y "Ver decants" (baja a la sección de decants).
6. Mantén el cambio automático cada 6 segundos, las flechas y los puntos.

**D · Destinatario:** personas que buscan un regalo de Navidad o quieren probar un perfume famoso antes de comprar la botella completa; casi todas entran desde el celular.

**L · Límites:**
- No cambies el resto de la página: fondo blanco, tarjetas, menú, colores, logo, perfumes, fotos del catálogo ni precios.
- El texto debe leerse bien sobre el fondo (oscurece un poco la foto detrás del texto si hace falta).
- Que se vea bien en celular, con la misma altura de portada que hoy (unos 420 px en celular).
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT".

**E · Estructura y cómo sabremos que quedó:**
- En el link de Vercel, la portada muestra 3 diapositivas navideñas: Dior Sauvage, Chanel N°5 y Valentino Uomo Born in Roma Intense, cada uno con su foto y su precio.
- Leo "Regala una esencia esta Navidad" y el botón "Ver [perfume]" me lleva a su ficha.
- En el celular se ve completa, sin textos encima del frasco.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

## Siguientes pasos
- Prompt 04 · Páginas de Envíos, Cambios y devoluciones y Preguntas frecuentes; cambiar "Pago seguro: Tarjeta, PSE" por lo que es real (contra entrega o WhatsApp); esconder Instagram, TikTok y Facebook hasta tener los links.
- En enero: volver a la portada normal (guardar las fotos actuales).
- Capa 2 · "Mi cuenta" con login de Google (`/capa-2-cuentas`).
