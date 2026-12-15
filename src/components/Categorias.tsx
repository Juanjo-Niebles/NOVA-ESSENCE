/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { foto } from "@/content/producto";
import FiltroLink from "./FiltroLink";

const categorias = [
  { nombre: "Hombres", foto: "1610461888750-10bfc601b874", filtro: "hombre" },
  { nombre: "Mujeres", foto: "1595425959632-34f2822322ce", filtro: "mujer" },
  { nombre: "Decants", foto: "1654524438549-10892fe4aec4" },
  { nombre: "Árabes", foto: "1761329842950-f3551938e4da", filtro: "arabe" },
  { nombre: "Diseñador", foto: "1594035910387-fea47794261f", filtro: "disenador" },
];

export default function Categorias() {
  return (
    <section id="categorias">
      <div className="wrap">
        <div className="section-head"><div className="eyebrow">Explora</div><h2>Compra por categoría</h2></div>
        <div className="cats">
          {categorias.map((c) => {
            const contenido = (
              <>
                <div className="ph"><img src={`${foto(c.foto, 500)}&h=500`} alt="" loading="lazy" /></div>
                <span>{c.nombre}</span>
              </>
            );
            return c.filtro ? (
              <FiltroLink key={c.nombre} className="cat" filtro={c.filtro}>{contenido}</FiltroLink>
            ) : (
              <Link key={c.nombre} className="cat" href="/#decants">{contenido}</Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
