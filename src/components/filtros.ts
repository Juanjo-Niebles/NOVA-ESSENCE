// Filtros y búsqueda de perfumes: los usan el menú, las categorías, las familias y "Más vendidos".
import type { Perfume } from "@/content/producto";

// "todos", "hombre", "mujer", "arabe", "disenador", "ofertas" o una familia: "nota:dulce"
export type Filtro = string;

// Quita mayúsculas y tildes: "Cítrico" → "citrico"
export const normalizar = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Palabras que identifican cada familia olfativa (en las notas o en la pirámide del perfume).
export const familias: Record<string, { nombre: string; palabras: string[] }> = {
  amaderado: { nombre: "Amaderado", palabras: ["amaderado", "madera", "cedro", "sandalo", "vetiver", "oud"] },
  dulce: { nombre: "Dulce", palabras: ["dulce", "avainillado", "caramelo", "lacteo", "gourmand"] },
  citrico: { nombre: "Cítrico", palabras: ["citrico", "limon", "lima", "mandarina"] },
  floral: { nombre: "Floral", palabras: ["floral", "rosa", "jazmin", "peonia", "nardo", "azahar", "iris"] },
  ambar: { nombre: "Ámbar", palabras: ["ambar"] },
  frutal: { nombre: "Frutal", palabras: ["frutal", "manzana", "pera", "durazno", "melon", "pina", "ciruela", "grosella", "frutas"] },
};

const textoNotas = (p: Perfume) => normalizar(p.notas.join(" "));
const textoPiramide = (p: Perfume) => normalizar(`${p.salida} ${p.corazon} ${p.fondo}`);

export function cumpleFiltro(p: Perfume, f: Filtro) {
  if (f === "todos") return true;
  if (f === "ofertas") return !!p.antes;
  if (f === "hombre" || f === "mujer") return p.genero === f || p.genero === "unisex";
  if (f === "arabe" || f === "disenador") return p.coleccion === f;
  if (f.startsWith("nota:")) {
    const fam = familias[f.slice(5)];
    if (!fam) return true;
    // Dulce, Cítrico y Frutal se reconocen por las notas principales; el resto también por la pirámide.
    const texto = ["dulce", "frutal"].includes(f.slice(5)) ? textoNotas(p) : `${textoNotas(p)} ${textoPiramide(p)}`;
    return fam.palabras.some((w) => texto.includes(w));
  }
  return true;
}

// Búsqueda por nombre, marca o nota, sin importar mayúsculas ni tildes.
export function buscarPerfumes(lista: Perfume[], consulta: string) {
  const q = normalizar(consulta.trim());
  if (!q) return [];
  return lista.filter((p) =>
    normalizar(`${p.marca} ${p.nombre} ${p.notas.join(" ")} ${p.salida} ${p.corazon} ${p.fondo}`).includes(q),
  );
}

// Lleva a "Más vendidos" con un filtro puesto. En el inicio filtra sin recargar; en otra página vuelve al inicio.
export const urlFiltro = (f: Filtro) => `/?f=${encodeURIComponent(f)}#mas-vendidos`;

export function aplicarFiltroAqui(f: Filtro) {
  window.dispatchEvent(new CustomEvent("nova:filtro", { detail: f }));
  window.history.replaceState(null, "", urlFiltro(f));
  document.getElementById("mas-vendidos")?.scrollIntoView({ behavior: "smooth" });
}
