"use client";

import { foto } from "@/content/producto";

const categorias = [
  { nombre: "Hombres", foto: "1610461888750-10bfc601b874", href: "#mas-vendidos", filtro: "hombre" },
  { nombre: "Mujeres", foto: "1595425959632-34f2822322ce", href: "#mas-vendidos", filtro: "mujer" },
  { nombre: "Decants", foto: "1654524438549-10892fe4aec4", href: "#decants" },
  { nombre: "Árabes", foto: "1761329842950-f3551938e4da", href: "#colecciones" },
  { nombre: "Diseñador", foto: "1594035910387-fea47794261f", href: "#colecciones" },
];

export default function Categorias() {
  return (
    <section id="categorias">
      <div className="wrap">
        <div className="section-head"><div className="eyebrow">Explora</div><h2>Compra por categoría</h2></div>
        <div className="cats">
          {categorias.map((c) => (
            <a
              key={c.nombre}
              className="cat"
              href={c.href}
              onClick={() => c.filtro && window.dispatchEvent(new CustomEvent("nova:filtro", { detail: c.filtro }))}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="ph"><img src={`${foto(c.foto, 500)}&h=500`} alt="" loading="lazy" /></div>
              <span>{c.nombre}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
