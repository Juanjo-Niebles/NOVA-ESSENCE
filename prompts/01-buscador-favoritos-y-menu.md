## Prompt del coding agent · Buscador, favoritos y menú que funcionan

**P · Persona:** Actúa como desarrollador web de tiendas online, experto en que cada botón haga lo que promete.

**I · Instrucciones:**
1. **Buscador (lupa del encabezado, `src/components/Encabezado.tsx`):** al escribir, muestra debajo una lista con los perfumes de `src/content/producto.ts` que coincidan por nombre, marca o nota (sin importar mayúsculas ni tildes). Cada resultado lleva foto pequeña, nombre y precio, y al tocarlo abre su ficha. Si no hay resultados: "No encontramos ese perfume. Escríbenos por WhatsApp y te lo conseguimos". Con Enter abre el primer resultado.
2. **Favoritos (corazón ♡):** el corazón de cada tarjeta ya guarda favoritos en el navegador. Haz que el corazón del encabezado abra un panel lateral (igual al del carrito) con los perfumes favoritos: foto, nombre, precio, botón para ver el perfume y botón para quitarlo. Si está vacío: "Aún no tienes favoritos. Toca el ♡ de un perfume para guardarlo". Agrega también el ♡ en la ficha del perfume (`src/components/DetallePerfume.tsx`).
3. **Menú de arriba:** cada opción debe llevar a "Más vendidos" con el filtro correcto ya aplicado: OFERTAS → Ofertas, VER TODOS → Todos, HOMBRES → Hombre, MUJERES → Mujer, ÁRABES → Árabes, DISEÑADOR → Diseñador, DECANTS → sección de decants. Que también funcione cuando estás en la ficha de un perfume (vuelve al inicio con el filtro puesto). Haz lo mismo con las tarjetas de categorías y los banners de colecciones.
4. **Quita "LO NUEVO" y "TIENDAS"** del menú, porque todavía no hay perfumes nuevos ni tiendas físicas (las tiendas están en "Qué sigue" de la ficha).
5. **Familias olfativas** (Amaderado, Dulce, Cítrico, Floral, Ámbar, Frutal): al tocar una, filtra "Más vendidos" a los perfumes que tengan esa nota.
6. **"Mi cuenta" 👤:** por ahora muestra un aviso corto: "Muy pronto podrás entrar con Google para ver tus pedidos y favoritos". El login de verdad se hace en la Capa 2.

**D · Destinatario:** personas que quieren saber si un perfume les gusta antes de comprar la botella completa; entran desde el celular, buscan un perfume que vieron en redes y quieren guardarlo o pedir un decant.

**L · Límites:**
- No cambies el diseño, los colores, el logo, los perfumes, las fotos ni los precios.
- No conectes servicios nuevos: los favoritos se siguen guardando en el navegador (Supabase llega en la Capa 3).
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link de Vercel: escribo "dior" en la lupa y salen Sauvage y Miss Dior; escribo "vainilla" y salen los perfumes con esa nota.
- Marco 2 perfumes con ♡, toco el corazón de arriba y los veo en el panel; los puedo quitar.
- Toco HOMBRES en el menú (también desde la ficha de un perfume) y veo solo perfumes de hombre.
- Toco "Dulce" en familias olfativas y se filtran los perfumes dulces.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

## Siguientes pasos
- Prompt 02 · Páginas de Envíos, Cambios y devoluciones y Preguntas frecuentes; cambiar "Pago seguro: Tarjeta, PSE" por lo que es real (contra entrega o WhatsApp); esconder Instagram, TikTok y Facebook hasta tener los links.
- Capa 2 · "Mi cuenta" con login de Google (`/capa-2-cuentas`).
