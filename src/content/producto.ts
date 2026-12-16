// Contenido de la tienda NOVA ESSENCE.
// Aquí viven los textos, los perfumes y los precios. Cambia este archivo para actualizar la tienda.

export const producto = {
  nombre: "NOVA ESSENCE",
  // Frase del proyecto: ¿Qué es? → ¿Para quién? → ¿Qué soluciona?
  titulo: "Perfumes originales en botella o en decant",
  subtitulo:
    "Para quienes aman las fragancias y no quieren comprar a ciegas: prueba primero en decant y luego lleva la botella completa.",
  botonPrincipal: "Comprar ahora",
  anuncio: "ENVÍOS A TODO EL PAÍS · 100% ORIGINALES · PAGA CONTRA ENTREGA",
  // TODO: reemplazar por el WhatsApp real (código de país + número, sin espacios ni +).
  whatsapp: "570000000000",
  colores: {
    principal: "#141414",
    secundario: "#6b4f2e",
  },
};

// Promo de Navidad: Kit Regalo con 3 decants de 5 ML a elección.
// PRECIO DE EJEMPLO: reemplazar por el real.
export const kitRegalo = {
  precio: 99000,
  antes: 120000,
  foto: "1622952826417-6212791163ab", // frascos pequeños de muestra (Unsplash)
};

export type Genero = "hombre" | "mujer" | "unisex";
export type Coleccion = "arabe" | "disenador";

export type Perfume = {
  id: string;
  marca: string;
  nombre: string;
  tipo: string;
  ml: number; // tamaño de la botella
  genero: Genero; // "unisex" aparece en Hombre y en Mujer
  coleccion: Coleccion;
  notas: string[];
  precio: number; // precio de la botella
  antes?: number; // precio antes de la oferta
  decant: number; // precio del decant de 3 ML
  // Fotos: un id de Unsplash ("1523293182086-...") o una ruta propia ("/perfumes/hawas-ice.jpg").
  // Para poner tus fotos, guárdalas en public/perfumes/ y cambia la ruta aquí.
  fotos: string[];
  salida: string;
  corazon: string;
  fondo: string;
  duracion: number; // 0 a 100
  estela: number; // 0 a 100
  temporada: string;
  descripcion: string;
};

// PRECIOS DE EJEMPLO en pesos colombianos: reemplazar por los reales.
export const perfumes: Perfume[] = [
  {
    id: "dior-sauvage-edp", marca: "Dior", nombre: "Sauvage", tipo: "Eau de Parfum", ml: 100, genero: "hombre", coleccion: "disenador",
    notas: ["Aromático", "Fresco especiado", "Ámbar"], precio: 650000, decant: 42000,
    fotos: ["1747916148863-7164d8920b57", "/perfumes/dior-sauvage-edp-2.jpg", "/perfumes/dior-sauvage-edp-3.jpg", "/perfumes/dior-sauvage-edp-4.jpg"],
    salida: "Bergamota de Calabria", corazon: "Pimienta de Sichuan, lavanda, anís estrellado, nuez moscada", fondo: "Ambroxan, vainilla",
    duracion: 85, estela: 80, temporada: "Todo el año",
    descripcion: "Fresco, especiado y magnético. Un clásico moderno que funciona de día y de noche.",
  },
  {
    id: "versace-eros", marca: "Versace", nombre: "Eros", tipo: "Eau de Toilette", ml: 100, genero: "hombre", coleccion: "disenador",
    notas: ["Dulce", "Aromático", "Avainillado"], precio: 390000, antes: 450000, decant: 25000,
    fotos: ["1587017539504-67cfbddac569", "/perfumes/versace-eros-2.jpg", "/perfumes/versace-eros-3.jpg", "/perfumes/versace-eros-4.jpg"],
    salida: "Menta, manzana verde, limón", corazon: "Haba tonka, ambroxan, geranio", fondo: "Vainilla, vetiver, cedro",
    duracion: 80, estela: 85, temporada: "Noche / todo el año",
    descripcion: "Fresco, dulce y seductor. Uno de los perfumes masculinos más reconocidos para salir de noche.",
  },
  {
    id: "carolina-herrera-good-girl", marca: "Carolina Herrera", nombre: "Good Girl", tipo: "Eau de Parfum", ml: 80, genero: "mujer", coleccion: "disenador",
    notas: ["Dulce", "Floral", "Avainillado"], precio: 560000, decant: 38000,
    fotos: ["/perfumes/carolina-herrera-good-girl.jpg", "/perfumes/carolina-herrera-good-girl-2.jpg", "/perfumes/carolina-herrera-good-girl-3.jpg", "/perfumes/carolina-herrera-good-girl-4.jpg"],
    salida: "Almendra, café", corazon: "Nardo, jazmín sambac", fondo: "Haba tonka, cacao",
    duracion: 85, estela: 80, temporada: "Noche / otoño",
    descripcion: "Audaz y femenino: el contraste entre flores blancas luminosas y un fondo oscuro de cacao y tonka.",
  },
  {
    id: "lattafa-yara", marca: "Lattafa", nombre: "Yara", tipo: "Eau de Parfum", ml: 100, genero: "mujer", coleccion: "arabe",
    notas: ["Dulce", "Avainillado", "Frutal"], precio: 160000, antes: 190000, decant: 12000,
    fotos: ["/perfumes/lattafa-yara.jpg", "/perfumes/lattafa-yara-2.jpg", "/perfumes/lattafa-yara-3.jpg", "/perfumes/lattafa-yara-4.jpg"],
    salida: "Orquídea, heliotropo, mandarina", corazon: "Acorde gourmand, frutas tropicales", fondo: "Vainilla, almizcle, sándalo",
    duracion: 75, estela: 70, temporada: "Todo el año",
    descripcion: "Cremoso, dulce y tropical. Uno de los árabes femeninos más queridos por su relación calidad-precio.",
  },
  {
    id: "rasasi-hawas-ice", marca: "Rasasi", nombre: "Hawas Ice", tipo: "Eau de Parfum", ml: 100, genero: "hombre", coleccion: "arabe",
    notas: ["Fresco", "Acuático", "Frutal"], precio: 280000, decant: 18000,
    fotos: ["/perfumes/rasasi-hawas-ice.jpg", "/perfumes/rasasi-hawas-ice-2.jpg", "/perfumes/rasasi-hawas-ice-3.jpg", "/perfumes/rasasi-hawas-ice-4.jpg"],
    salida: "Manzana, limón, bergamota", corazon: "Ciruela, flor de azahar, cardamomo", fondo: "Ámbar gris, almizcle, pachulí",
    duracion: 75, estela: 75, temporada: "Calor / día",
    descripcion: "La versión más helada de Hawas: fresca, frutal y acuática, ideal para el calor.",
  },
  {
    id: "rasasi-hawas-fire", marca: "Rasasi", nombre: "Hawas Fire", tipo: "Eau de Parfum", ml: 100, genero: "hombre", coleccion: "arabe",
    notas: ["Especiado", "Dulce", "Ámbar"], precio: 280000, decant: 18000,
    fotos: ["/perfumes/rasasi-hawas-fire.jpg", "/perfumes/rasasi-hawas-fire-2.jpg", "/perfumes/rasasi-hawas-fire-3.jpg", "/perfumes/rasasi-hawas-fire-4.jpg"],
    salida: "Pimienta, manzana, bergamota", corazon: "Canela, lavanda", fondo: "Ámbar, vainilla, almizcle",
    duracion: 80, estela: 80, temporada: "Noche / frío",
    descripcion: "El lado cálido de Hawas: especiado, dulce y envolvente para las noches frías.",
  },
  {
    id: "afnan-9pm-night-out", marca: "Afnan", nombre: "9PM Night Out", tipo: "Eau de Parfum", ml: 100, genero: "hombre", coleccion: "arabe",
    notas: ["Dulce", "Avainillado", "Ámbar"], precio: 230000, decant: 15000,
    fotos: ["/perfumes/afnan-9pm-night-out.jpg", "/perfumes/afnan-9pm-night-out-2.jpg", "/perfumes/afnan-9pm-night-out-3.jpg", "/perfumes/afnan-9pm-night-out-4.jpg"],
    salida: "Manzana, canela, lavanda, bergamota", corazon: "Flor de azahar, lirio de los valles", fondo: "Vainilla, haba tonka, ámbar, pachulí",
    duracion: 85, estela: 85, temporada: "Noche",
    descripcion: "Dulce, cálido y llamativo. Hecho para salir de noche y dejar huella.",
  },
  {
    id: "armaf-mandarin-sky", marca: "Armaf", nombre: "Odyssey Mandarin Sky", tipo: "Eau de Parfum", ml: 100, genero: "hombre", coleccion: "arabe",
    notas: ["Cítrico", "Dulce", "Ámbar"], precio: 220000, decant: 15000,
    fotos: ["/perfumes/armaf-mandarin-sky.jpg", "/perfumes/armaf-mandarin-sky-2.jpg", "/perfumes/armaf-mandarin-sky-3.jpg", "/perfumes/armaf-mandarin-sky-4.jpg"],
    salida: "Mandarina, naranja amarga", corazon: "Caramelo, salvia", fondo: "Haba tonka, ámbar, vetiver",
    duracion: 80, estela: 80, temporada: "Todo el año",
    descripcion: "Mandarina jugosa con un fondo dulce de caramelo y tonka. Alegre y muy fácil de llevar.",
  },
  {
    id: "valentino-uomo-born-in-roma-intense", marca: "Valentino", nombre: "Uomo Born in Roma Intense", tipo: "Eau de Parfum", ml: 100, genero: "hombre", coleccion: "disenador",
    notas: ["Avainillado", "Ámbar", "Lavanda"], precio: 620000, decant: 40000,
    fotos: ["/perfumes/valentino-uomo-born-in-roma-intense.jpg", "/perfumes/valentino-uomo-born-in-roma-intense-2.jpg", "/perfumes/valentino-uomo-born-in-roma-intense-3.jpg", "/perfumes/valentino-uomo-born-in-roma-intense-4.jpg"],
    salida: "Vainilla", corazon: "Lavanda", fondo: "Vetiver",
    duracion: 85, estela: 80, temporada: "Noche / frío",
    descripcion: "Vainilla intensa con lavanda y vetiver. Elegante, cálido y muy seductor.",
  },
  {
    id: "armani-acqua-di-gio", marca: "Giorgio Armani", nombre: "Acqua di Giò", tipo: "Eau de Toilette", ml: 100, genero: "hombre", coleccion: "disenador",
    notas: ["Acuático", "Cítrico", "Aromático"], precio: 480000, decant: 32000,
    fotos: ["/perfumes/armani-acqua-di-gio.jpg", "/perfumes/armani-acqua-di-gio-2.jpg", "/perfumes/armani-acqua-di-gio-3.jpg", "/perfumes/armani-acqua-di-gio-4.jpg"],
    salida: "Lima, limón, bergamota, jazmín", corazon: "Notas marinas, romero, durazno", fondo: "Almizcle blanco, cedro, pachulí",
    duracion: 70, estela: 65, temporada: "Calor / día",
    descripcion: "El aroma del mar mediterráneo. Fresco, limpio y atemporal.",
  },
  {
    id: "valentino-donna-born-in-roma", marca: "Valentino", nombre: "Donna Born in Roma", tipo: "Eau de Parfum", ml: 100, genero: "mujer", coleccion: "disenador",
    notas: ["Avainillado", "Floral", "Amaderado"], precio: 650000, decant: 45000,
    fotos: ["/perfumes/valentino-donna-born-in-roma.jpg", "/perfumes/valentino-donna-born-in-roma-2.jpg", "/perfumes/valentino-donna-born-in-roma-3.jpg", "/perfumes/valentino-donna-born-in-roma-4.jpg"],
    salida: "Grosella negra, pera, bergamota", corazon: "Jazmín", fondo: "Vainilla bourbon, maderas de cachemira",
    duracion: 85, estela: 80, temporada: "Todo el año",
    descripcion: "Floral y avainillado con un toque moderno. Un clásico de la mujer contemporánea.",
  },
  {
    id: "chanel-no5", marca: "Chanel", nombre: "N°5", tipo: "Eau de Parfum", ml: 100, genero: "mujer", coleccion: "disenador",
    notas: ["Floral", "Empolvado", "Aldehídico"], precio: 790000, decant: 48000,
    fotos: ["1541643600914-78b084683601", "/perfumes/chanel-no5-2.jpg", "/perfumes/chanel-no5-3.jpg", "/perfumes/chanel-no5-4.jpg"],
    salida: "Aldehídos, neroli, bergamota", corazon: "Rosa de mayo, jazmín, iris", fondo: "Vainilla, sándalo, vetiver",
    duracion: 85, estela: 75, temporada: "Otoño / invierno",
    descripcion: "El clásico floral aldehídico por excelencia. Atemporal, luminoso y femenino.",
  },
  {
    id: "lattafa-eclaire", marca: "Lattafa", nombre: "Eclaire", tipo: "Eau de Parfum", ml: 100, genero: "mujer", coleccion: "arabe",
    notas: ["Dulce", "Caramelo", "Lácteo"], precio: 190000, decant: 13000,
    fotos: ["/perfumes/lattafa-eclaire.jpg", "/perfumes/lattafa-eclaire-2.jpg", "/perfumes/lattafa-eclaire-3.jpg", "/perfumes/lattafa-eclaire-4.jpg"],
    salida: "Caramelo, leche, azúcar", corazon: "Miel, flores blancas", fondo: "Vainilla, praliné, almizcle",
    duracion: 80, estela: 75, temporada: "Otoño / invierno",
    descripcion: "Un postre en frasco: caramelo, leche y vainilla. Dulce, cremoso y adictivo.",
  },
  {
    id: "al-haramain-amber-oud-gold", marca: "Al Haramain", nombre: "Amber Oud Gold Edition", tipo: "Eau de Parfum", ml: 120, genero: "unisex", coleccion: "arabe",
    notas: ["Dulce", "Ámbar", "Frutal"], precio: 300000, decant: 20000,
    fotos: ["/perfumes/al-haramain-amber-oud-gold.jpg", "/perfumes/al-haramain-amber-oud-gold-2.jpg", "/perfumes/al-haramain-amber-oud-gold-3.jpg", "/perfumes/al-haramain-amber-oud-gold-4.jpg"],
    salida: "Bergamota, notas verdes", corazon: "Melón, piña, ámbar", fondo: "Vainilla, almizcle, maderas",
    duracion: 90, estela: 85, temporada: "Todo el año",
    descripcion: "Dulce, frutal y ambarado, con una estela que se nota. Para él y para ella.",
  },
  {
    id: "al-wataniah-sabah-al-ward", marca: "Al Wataniah", nombre: "Sabah Al Ward", tipo: "Eau de Parfum", ml: 100, genero: "mujer", coleccion: "arabe",
    notas: ["Floral", "Rosa", "Frutal"], precio: 120000, decant: 10000,
    fotos: ["/perfumes/al-wataniah-sabah-al-ward.jpg", "/perfumes/al-wataniah-sabah-al-ward-2.jpg", "/perfumes/al-wataniah-sabah-al-ward-3.jpg", "/perfumes/al-wataniah-sabah-al-ward-4.jpg"],
    salida: "Frutas rojas, bergamota", corazon: "Rosa, jazmín, peonía", fondo: "Almizcle, vainilla",
    duracion: 70, estela: 65, temporada: "Primavera / día",
    descripcion: "Una mañana de rosas: floral, frutal y femenino, a un precio muy accesible.",
  },
];

export const foto = (id: string, w = 900) =>
  id.startsWith("/") ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const precio = (n: number) => "$" + Math.round(n).toLocaleString("es-CO");

const redondear = (n: number) => Math.round(n / 1000) * 1000;
const factorDecant: Record<number, number> = { 3: 1, 5: 1.5, 10: 2.6 };
export const precioDecant = (p: Perfume, ml: number) => redondear(p.decant * factorDecant[ml]);

export const nombreCompleto = (p: Perfume) => `${p.marca} ${p.nombre}`;

export const enlaceWhatsapp = (mensaje?: string) =>
  `https://wa.me/${producto.whatsapp}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ""}`;
