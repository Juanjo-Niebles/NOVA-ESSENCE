"use client";

import { useEffect, useState } from "react";
import { foto, producto } from "@/content/producto";
import { IcoDer, IcoIzq } from "./Iconos";

const fotos = ["1615634260167-c8cdede054de", "1784183972601-17a1b00ea05e", "1595425959632-34f2822322ce"];

export default function Portada() {
  const [actual, setActual] = useState(0);

  // Cambia de foto sola cada 6 segundos.
  useEffect(() => {
    const t = setTimeout(() => setActual((a) => (a + 1) % fotos.length), 6000);
    return () => clearTimeout(t);
  }, [actual]);

  const ir = (n: number) => setActual((n + fotos.length) % fotos.length);

  return (
    <div className="hero" aria-roledescription="carrusel">
      {fotos.map((id, i) => (
        <div key={id} className={`slide${i === actual ? " on" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={foto(id, 1800)} alt="" />
        </div>
      ))}
      <div className="hero-copy">
        <div className="wrap">
          <div className="inner">
            <div className="eyebrow">Nueva colección</div>
            <h1>Encuentra tu esencia</h1>
            <p>Perfumes originales de diseñador y árabes. Pruébalos primero en decant y lleva la botella cuando estés seguro.</p>
            <div className="actions">
              <a className="btn btn-light" href="#mas-vendidos">{producto.botonPrincipal}</a>
              <a className="btn btn-light" href="#decants">Ver decants</a>
            </div>
          </div>
        </div>
      </div>
      <button className="arrow prev" aria-label="Imagen anterior" onClick={() => ir(actual - 1)}><IcoIzq /></button>
      <button className="arrow next" aria-label="Imagen siguiente" onClick={() => ir(actual + 1)}><IcoDer /></button>
      <div className="hero-dots">
        {fotos.map((id, i) => (
          <button key={id} aria-label={`Ir a la imagen ${i + 1}`} className={i === actual ? "on" : ""} onClick={() => ir(i)} />
        ))}
      </div>
    </div>
  );
}
