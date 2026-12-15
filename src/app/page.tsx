/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { foto } from "@/content/producto";
import Portada from "@/components/Portada";
import Categorias from "@/components/Categorias";
import MasVendidos from "@/components/MasVendidos";
import FiltroLink from "@/components/FiltroLink";

const familias = [
  { id: "amaderado", nombre: "Amaderado", icono: <><path d="M12 22V9" /><path d="M12 9l-5 5M12 13l5-4" /><path d="M5 22h14" /></> },
  { id: "dulce", nombre: "Dulce", icono: <><path d="M7 4h10l-2 6H9z" /><path d="M9 10v10h6V10" /></> },
  { id: "citrico", nombre: "Cítrico", icono: <><circle cx="12" cy="12" r="8" /><path d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11" /></> },
  { id: "floral", nombre: "Floral", icono: <><circle cx="12" cy="10" r="2.5" /><path d="M12 7.5C12 4 15 3 16 5s-1.5 4-4 5M12 7.5C12 4 9 3 8 5s1.5 4 4 5M9.5 10C6 10 5 13 7 14s4-1.5 5-4M14.5 10c3.5 0 4.5 3 2.5 4s-4-1.5-5-4M12 12.5V21" /></> },
  { id: "ambar", nombre: "Ámbar", icono: <path d="M12 3l7 9-7 9-7-9z" /> },
  { id: "frutal", nombre: "Frutal", icono: <><circle cx="12" cy="14" r="7" /><path d="M12 7c0-2 1-4 3-4" /></> },
];

const beneficios = [
  { t: "Envío nacional", d: "Entrega en 2 a 5 días hábiles", icono: <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></> },
  { t: "100% originales", d: "Garantía de autenticidad", icono: <><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" /><path d="M9 12l2 2 4-4" /></> },
  { t: "Pago seguro", d: "Tarjeta, PSE o contra entrega", icono: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /></> },
  { t: "Asesoría personal", d: "Te ayudamos a elegir por WhatsApp", icono: <path d="M4 20l1.3-4A8 8 0 1 1 8 19z" /> },
];

const Linea = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>{children}</svg>
);

export default function Home() {
  return (
    <main>
      <Portada />
      <Categorias />
      <MasVendidos />

      {/* Decants */}
      <section id="decants" style={{ background: "var(--card)" }}>
        <div className="wrap split">
          <div className="ph"><img src={foto("1784924239523-c725839b1de7", 1100)} alt="Frascos de perfume y muestras" loading="lazy" /></div>
          <div>
            <div className="eyebrow">Prueba antes de comprar</div>
            <h2 className="h2">¿Qué es un decant?</h2>
            <p>Es una porción del perfume original, envasada en un atomizador pequeño. Pruebas cómo funciona en tu piel por varios días, o lo llevas en el bolso, sin pagar la botella completa.</p>
            <div className="sizes">
              <div className="size-card"><b>3 ML</b><span>≈ 40 atomizaciones</span></div>
              <div className="size-card"><b>5 ML</b><span>≈ 70 atomizaciones</span></div>
              <div className="size-card"><b>10 ML</b><span>≈ 140 atomizaciones</span></div>
            </div>
            <Link className="btn btn-dark" href="#mas-vendidos">Ver perfumes en decant</Link>
          </div>
        </div>
      </section>

      {/* Familias olfativas */}
      <section>
        <div className="wrap">
          <div className="section-head"><div className="eyebrow">Familias olfativas</div><h2>¿Qué aroma te gusta?</h2></div>
          <div className="families">
            {familias.map((f) => (
              <FiltroLink key={f.nombre} className="family" filtro={`nota:${f.id}`}>
                <span className="ico"><Linea>{f.icono}</Linea></span>{f.nombre}
              </FiltroLink>
            ))}
          </div>
        </div>
      </section>

      {/* Colecciones */}
      <section id="colecciones" style={{ paddingTop: 0 }}>
        <div className="wrap banners">
          <FiltroLink className="banner" filtro="arabe">
            <img src={foto("1761329842950-f3551938e4da", 1100)} alt="" loading="lazy" />
            <div className="txt"><div className="eyebrow">Colección</div><h3>Perfumes árabes</h3><span className="btn btn-light">Descubrir</span></div>
          </FiltroLink>
          <FiltroLink className="banner" filtro="disenador">
            <img src={foto("1541643600914-78b084683601", 1100)} alt="" loading="lazy" />
            <div className="txt"><div className="eyebrow">Colección</div><h3>Perfumes de diseñador</h3><span className="btn btn-light">Descubrir</span></div>
          </FiltroLink>
        </div>
      </section>

      {/* Beneficios */}
      <div className="wrap">
        <div className="perks">
          {beneficios.map((b) => (
            <div key={b.t} className="perk">
              <span className="ico"><Linea>{b.icono}</Linea></span>
              <div><b>{b.t}</b><span>{b.d}</span></div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
