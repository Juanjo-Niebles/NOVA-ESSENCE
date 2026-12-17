# Ficha del producto: NOVA ESSENCE

## La frase
NOVA ESSENCE es una tienda online de perfumes originales en botella y en decant para personas que quieren saber si un perfume les gusta sin comprar la botella completa, que les permite probarlo primero en decant y, si les encanta, comprar el perfume completo.

## El problema
Una botella de perfume original cuesta entre $300.000 y $800.000. Mucha gente se antoja de un perfume (por redes o porque se lo olió a alguien) pero no sabe si le va a gustar en su piel, y comprar la botella completa a ciegas es arriesgar mucha plata.

## Para quién es
Personas que quieren saber si un perfume les gusta sin comprar la botella completa: primero compran un decant (una muestra en atomizador) y, si les gusta, después compran el perfume completo.

## La acción principal (función estrella del MVP)
Elegir un perfume, escoger decant (3, 5 o 10 ML) o botella completa, y hacer el pedido.

## Pantallas (del boceto)
1. Lo que ve alguien al entrar: portada con carrusel, categorías (Hombres, Mujeres, Decants, Árabes, Diseñador), "Más vendidos" con filtros, qué es un decant y colecciones.
2. La acción principal: ficha del perfume con fotos, selector botella/decant, tamaño, cantidad, notas olfativas y botón para agregar al carrito o comprar por WhatsApp.
3. Qué pasa después: el carrito muestra el resumen y el pedido se envía por WhatsApp (pago contra entrega).

## Cómo usa cada herramienta
- **Landing (GitHub + Vercel):** la tienda publicada con los 16 perfumes, la explicación de los decants y cómo comprar.
- **Cuentas (WorkOS):** entrar con Google para guardar favoritos y ver sus pedidos. Para comprar hay que tener cuenta (así cada pedido queda a nombre de alguien y se evitan pedidos falsos).
- **Datos (Supabase):** pedidos (perfume, decant o botella, tamaño, cantidad, total, fecha, estado, nombre y celular para la entrega) y favoritos. Cada persona ve solo lo suyo. No se guardan datos innecesarios (nada de cédula).
- **Métricas (PostHog):** visitas a la tienda, cuántos eligen decant vs. botella, cuántos hacen el pedido y los perfumes más vistos. Solo clics y visitas: nunca nombres, correos ni celulares.
- **Agente de voz (ElevenLabs):** un vendedor virtual que responde las preguntas frecuentes de los clientes.

## Marca
- Nombre: NOVA ESSENCE
- Colores: principal #141414 · secundario #6b4f2e
- Estilo: elegante y minimalista, fondos claros, letras finas y fotos grandes de los frascos. Logo: frasco inclinado rociando el nombre.

## Ruta por capas
- Capa 1 · Landing: tienda publicada en Vercel con catálogo, ficha de perfume, carrito y pedido por WhatsApp. Que todas las funciones visibles funcionen.
- Capa 2 · Cuentas: login con Google; "Mi cuenta" muestra favoritos y pedidos.
- Capa 3 · Datos: guardar pedidos y favoritos en Supabase.
- Capa 4 · Métricas: medir visitas, decant vs. botella, pedidos y perfumes más vistos.
- Capa 5 · Agente de voz: asistente que responde las preguntas frecuentes.

## Qué sigue (fuera del MVP)
- Pago en línea con tarjeta, PSE o Nequi (por ahora: contra entrega o WhatsApp).
- Kit de decants: el cliente arma su caja con 3 o 5 muestras.
- Reseñas de clientes en cada perfume.
- Panel del dueño para cambiar precios y fotos sin tocar código.
- Tiendas físicas o puntos de entrega.

## Preguntas que responde el agente de voz
1. ¿Qué es un decant y cuánto dura?
2. ¿Los perfumes son originales?
3. ¿Cuánto tarda el envío y cuánto cuesta?
4. ¿Cómo pago? (contra entrega o por WhatsApp)
5. ¿Qué perfume me recomiendas si me gustan los aromas dulces, frescos o amaderados?
