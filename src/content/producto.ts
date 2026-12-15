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

export type Genero = "hombre" | "mujer" | "unisex";

export type Perfume = {
  id: string;
  marca: string;
  nombre: string;
  tipo: string;
  genero: Genero;
  notas: string[];
  precio: number; // botella de 100 ML (o el kit)
  antes?: number; // precio antes de la oferta
  decant: number | null; // precio del decant de 3 ML
  kit?: boolean;
  fotos: string[]; // ids de fotos de Unsplash
  salida: string;
  corazon: string;
  fondo: string;
  duracion: number; // 0 a 100
  estela: number; // 0 a 100
  temporada: string;
  descripcion: string;
};

// Precios de ejemplo en pesos colombianos: reemplazar por los reales.
export const perfumes: Perfume[] = [
  {
    id: "bleu-de-chanel", marca: "Chanel", nombre: "Bleu de Chanel", tipo: "Eau de Parfum", genero: "hombre",
    notas: ["Amaderado", "Cítrico", "Aromático"], precio: 720000, decant: 45000,
    fotos: ["1523293182086-7651a899d37f"],
    salida: "Toronja, limón, menta", corazon: "Jengibre, nuez moscada, jazmín", fondo: "Sándalo, cedro, incienso",
    duracion: 80, estela: 70, temporada: "Todo el año",
    descripcion: "Un aromático amaderado elegante y versátil: fresco al inicio, profundo al final. Perfecto para la oficina y la noche.",
  },
  {
    id: "chanel-no5", marca: "Chanel", nombre: "N°5", tipo: "Eau de Parfum", genero: "mujer",
    notas: ["Floral", "Empolvado", "Aldehídico"], precio: 790000, decant: 48000,
    fotos: ["1541643600914-78b084683601"],
    salida: "Aldehídos, neroli, bergamota", corazon: "Rosa de mayo, jazmín, iris", fondo: "Vainilla, sándalo, vetiver",
    duracion: 85, estela: 75, temporada: "Otoño / invierno",
    descripcion: "El clásico floral aldehídico por excelencia. Atemporal, luminoso y femenino.",
  },
  {
    id: "coco-noir", marca: "Chanel", nombre: "Coco Noir", tipo: "Eau de Parfum", genero: "mujer",
    notas: ["Ámbar", "Floral", "Avainillado"], precio: 760000, antes: 820000, decant: 46000,
    fotos: ["1594035910387-fea47794261f", "1585218334450-afcf929da36e"],
    salida: "Bergamota, toronja", corazon: "Rosa, jazmín, geranio", fondo: "Pachulí, haba tonka, vainilla, incienso",
    duracion: 90, estela: 80, temporada: "Noche / invierno",
    descripcion: "Oriental intenso y misterioso, con un fondo cálido de pachulí y vainilla. Hecho para la noche.",
  },
  {
    id: "luna-rossa-black", marca: "Prada", nombre: "Luna Rossa Black", tipo: "Eau de Parfum", genero: "hombre",
    notas: ["Ámbar", "Amaderado", "Almizclado"], precio: 520000, decant: 35000,
    fotos: ["1610461888750-10bfc601b874"],
    salida: "Bergamota", corazon: "Angélica, pachulí", fondo: "Ámbar, almizcle, cumarina",
    duracion: 75, estela: 65, temporada: "Otoño / invierno",
    descripcion: "Un ambarado oscuro y sensual, de salida chispeante y fondo envolvente.",
  },
  {
    id: "versace-eros", marca: "Versace", nombre: "Eros", tipo: "Eau de Toilette", genero: "hombre",
    notas: ["Dulce", "Aromático", "Avainillado"], precio: 390000, antes: 450000, decant: 25000,
    fotos: ["1587017539504-67cfbddac569"],
    salida: "Menta, manzana verde, limón", corazon: "Haba tonka, ambroxan, geranio", fondo: "Vainilla, vetiver, cedro",
    duracion: 80, estela: 85, temporada: "Noche / todo el año",
    descripcion: "Fresco, dulce y seductor. Uno de los perfumes masculinos más reconocidos para salir de noche.",
  },
  {
    id: "kit-descubrimiento", marca: "NOVA ESSENCE", nombre: "Kit Descubrimiento", tipo: "3 decants × 5 ML", genero: "unisex",
    notas: ["Variado", "Ideal regalo"], precio: 99000, decant: null, kit: true,
    fotos: ["1784924239523-c725839b1de7", "1654524438549-10892fe4aec4"],
    salida: "Tú eliges", corazon: "Tres fragancias", fondo: "De nuestro catálogo",
    duracion: 0, estela: 0, temporada: "Todo el año",
    descripcion: "Elige tres fragancias del catálogo en decants de 5 ML y encuentra tu próximo favorito antes de comprar la botella.",
  },
];

export const foto = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const precio = (n: number) => "$" + Math.round(n).toLocaleString("es-CO");

const redondear = (n: number) => Math.round(n / 1000) * 1000;
const factorDecant: Record<number, number> = { 3: 1, 5: 1.5, 10: 2.6 };
export const precioDecant = (p: Perfume, ml: number) => redondear((p.decant ?? 0) * factorDecant[ml]);
export const precioBotella = (p: Perfume, ml: number) => (ml === 100 ? p.precio : redondear(p.precio * 0.65));

export const nombreCompleto = (p: Perfume) => (p.kit ? p.nombre : `${p.marca} ${p.nombre}`);

export const enlaceWhatsapp = (mensaje?: string) =>
  `https://wa.me/${producto.whatsapp}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ""}`;
