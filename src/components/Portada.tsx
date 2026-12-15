"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useState } from "react";
import { foto, nombreCompleto, perfumes, precio } from "@/content/producto";
import { IcoDer, IcoIzq } from "./Iconos";

// Portada de Navidad: un perfume por diapositiva sobre un fondo navideño (fotos gratuitas de Unsplash).
// En enero se puede volver a la portada normal cambiando esta lista.
const diapositivas = [
  { perfume: "dior-sauvage-edp", fondo: "1606040863247-b64b3940f0d3", titulo: "Regala una esencia esta Navidad", corto: "Sauvage" },
  { perfume: "chanel-no5", fondo: "1763887713698-fca552c57f58", titulo: "Un clásico bajo el árbol", corto: "Chanel N°5" },
  { perfume: "valentino-uomo-born-in-roma-intense", fondo: "1765378438159-35340697fc35", titulo: "La noche más elegante del año", corto: "Valentino Uomo" },
].map((d) => ({ ...d, p: perfumes.find((x) => x.id === d.perfume)! }));

export default function Portada() {
  const [actual, setActual] = useState(0);
  const d = diapositivas[actual];

  // Cambia de diapositiva sola cada 6 segundos.
  useEffect(() => {
    const t = setTimeout(() => setActual((a) => (a + 1) % diapositivas.length), 6000);
    return () => clearTimeout(t);
  }, [actual]);

  const ir = (n: number) => setActual((n + diapositivas.length) % diapositivas.length);

  return (
    <div className="hero hero-navidad" aria-roledescription="carrusel">
      {diapositivas.map((s, i) => (
        <div key={s.perfume} className={`slide${i === actual ? " on" : ""}`}>
          <img src={foto(s.fondo, 1800)} alt="" />
        </div>
      ))}
      <div className="hero-copy">
        <div className="wrap">
          <div className="inner" key={d.perfume}>
            <div className="eyebrow">Edición Navidad</div>
            <h1>{d.titulo}</h1>
            <div className="hero-pick">
              <Link href={`/producto/${d.p.id}`} className="hero-card" aria-label={`Ver ${nombreCompleto(d.p)}`}>
                <img src={foto(d.p.fotos[0], 700)} alt={nombreCompleto(d.p)} />
              </Link>
              <div className="hero-pick-txt">
                <b>{nombreCompleto(d.p)}</b>
                <span>{precio(d.p.precio)} · decant desde {precio(d.p.decant)}</span>
              </div>
            </div>
            <p>Pruébalo primero en decant o regálalo en botella.</p>
            <div className="actions">
              <Link className="btn btn-light" href={`/producto/${d.p.id}`}>Ver {d.corto}</Link>
              <a className="btn btn-light" href="#decants">Ver decants</a>
            </div>
          </div>
        </div>
      </div>
      <button className="arrow prev" aria-label="Diapositiva anterior" onClick={() => ir(actual - 1)}><IcoIzq /></button>
      <button className="arrow next" aria-label="Diapositiva siguiente" onClick={() => ir(actual + 1)}><IcoDer /></button>
      <div className="hero-dots">
        {diapositivas.map((s, i) => (
          <button key={s.perfume} aria-label={`Ir a la diapositiva ${i + 1}`} className={i === actual ? "on" : ""} onClick={() => ir(i)} />
        ))}
      </div>
    </div>
  );
}
