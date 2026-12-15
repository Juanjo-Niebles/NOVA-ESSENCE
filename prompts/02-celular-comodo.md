## Prompt del coding agent · Tienda cómoda en el celular

**P · Persona:** Actúa como diseñador de tiendas online para celular, experto en que todo se lea y se toque fácil con una mano.

**I · Instrucciones:** ajusta solo cómo se ve la página en pantallas de celular (hasta 520 px de ancho), en `src/app/globals.css` y, si hace falta, en los componentes de `src/components/`:
1. **Encabezado:** barra de anuncio en una sola línea con letra más pequeña; logo un poco más pequeño para que "NOVA ESSENCE" y los íconos no queden apretados.
2. **Portada (carrusel):** más baja (unos 420 px en vez de 550), título de unos 32 px, texto de 15 px y los dos botones más pequeños, uno al lado del otro.
3. **Más vendidos:** hoy cada tarjeta mide más de 600 px de alto y se ve una sola. Muéstralas en cuadrícula de **2 columnas**, con foto más pequeña, nombre y precio en letra más pequeña, máximo 2 etiquetas de notas y botón corto ("Agregar"). Los filtros (Todos, Hombre, Mujer…) en una sola fila que se desliza de lado.
4. **¿Qué es un decant?:** foto más baja y las tarjetas de 3, 5 y 10 ML en **una sola fila**.
5. **Familias olfativas:** 3 por fila, más compactas (hoy ocupan casi 700 px).
6. **Colecciones (Árabes / Diseñador):** banners más bajos (unos 200 px) con título más pequeño.
7. **Beneficios** (envío, originales, pago, asesoría): cuadrícula de 2 × 2 compacta.
8. **Pie de página:** más corto, con los enlaces en 2 columnas y menos espacio.
9. **Ficha del perfume:** foto principal más baja (unos 320 px), nombre de unos 28 px, precio de unos 30 px y las pestañas (Notas, Descripción, Sobre los decants, Reseñas) en una sola fila que se desliza de lado.
10. **General:** texto base de 15 px, títulos de sección de unos 26 px y menos espacio entre secciones (unos 40 px).

**D · Destinatario:** personas que quieren probar un perfume en decant antes de comprar la botella completa; casi todas entran desde el celular, por ejemplo desde un link en redes sociales.

**L · Límites:**
- No cambies cómo se ve en computador (pantallas de más de 520 px).
- No cambies colores, logo, textos, perfumes, fotos, precios ni lo que hace cada botón (buscador, favoritos, filtros, carrito, WhatsApp).
- Los botones deben seguir siendo fáciles de tocar (mínimo 44 px de alto).
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Abro el link de Vercel en mi celular (o en tamaño 375 px): veo 2 perfumes por fila en "Más vendidos", nada se sale de la pantalla hacia los lados y ningún texto ni imagen se ve gigante.
- La página de inicio queda bastante más corta que hoy (hoy mide unos 5.600 px de alto en celular).
- En la ficha de un perfume veo la foto, el nombre, el precio y el botón de comprar sin bajar tanto.
- En computador la página se ve igual que antes.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

## Siguientes pasos
- Prompt 03 · Páginas de Envíos, Cambios y devoluciones y Preguntas frecuentes; cambiar "Pago seguro: Tarjeta, PSE" por lo que es real (contra entrega o WhatsApp); esconder Instagram, TikTok y Facebook hasta tener los links.
- Capa 2 · "Mi cuenta" con login de Google (`/capa-2-cuentas`).
