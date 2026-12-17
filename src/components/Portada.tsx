"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useState } from "react";
import { enlaceWhatsapp, foto, kitRegalo, nombreCompleto, perfumes, precio } from "@/content/producto";
import { IcoDer, IcoIzq } from "./Iconos";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { urlIngreso } from "@/lib/ingreso";

// Portada de Navidad: un perfume por diapositiva sobre un fondo navideño (fotos gratuitas de Unsplash).
// En enero se puede volver a la portada normal cambiando esta lista.
const diapositivas = [
  { perfume: "dior-sauvage-edp", fondo: "1606040863247-b64b3940f0d3", titulo: "Regala una esencia esta Navidad", corto: "Sauvage" },
  { perfume: "chanel-no5", fondo: "1763887713698-fca552c57f58", titulo: "Un clásico bajo el árbol", corto: "Chanel N°5" },
  { perfume: "valentino-uomo-born-in-roma-intense", fondo: "1765378438159-35340697fc35", titulo: "La noche más elegante del año", corto: "Valentino Uomo" },
].map((d) => ({ ...d, p: perfumes.find((x) => x.id === d.perfume)! }));

// Cuarta diapositiva: promo del Kit Regalo (3 decants).
const promo = { id: "kit-regalo", fondo: "1602522946558-35609654253d" };
const mensajeKit = `Hola NOVA ESSENCE, quiero el Kit Regalo Navidad de 3 decants de 5 ML (${precio(kitRegalo.precio)}). Los perfumes que elijo son: `;
const fondos = [...diapositivas.map((s) => ({ id: s.perfume, fondo: s.fondo })), promo];
const total = fondos.length;

export default function Portada() {
  const [actual, setActual] = useState(0);
  // Solo se compra con cuenta: sin sesión, el kit lleva primero a iniciar sesión.
  const { user } = useAuth();
  const kit = user
    ? { href: enlaceWhatsapp(mensajeKit), target: "_blank", rel: "noopener noreferrer" }
    : { href: urlIngreso("/") };
  const d = diapositivas[actual]; // undefined en la diapositiva de la promo

  // Cambia de diapositiva sola cada 6 segundos.
  useEffect(() => {
    const t = setTimeout(() => setActual((a) => (a + 1) % total), 6000);
    return () => clearTimeout(t);
  }, [actual]);

  const ir = (n: number) => setActual((n + total) % total);

  return (
    <div className="hero hero-navidad" aria-roledescription="carrusel">
      {fondos.map((s, i) => (
        <div key={s.id} className={`slide${i === actual ? " on" : ""}`}>
          <img src={foto(s.fondo, 1800)} alt="" />
        </div>
      ))}
      <div className="hero-copy">
        <div className="wrap">
          {d ? (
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
          ) : (
          <div className="inner" key={promo.id}>
            <div className="eyebrow">Promo Navidad</div>
            <h1>Kit Regalo: 3 decants</h1>
            <div className="hero-pick">
              <a {...kit} className="hero-card" aria-label="Pedir el Kit Regalo por WhatsApp">
                <img src={foto(kitRegalo.foto, 700)} alt="Tres frascos pequeños de perfume" />
              </a>
              <div className="hero-pick-txt">
                <b>3 decants de 5 ML a elección</b>
                <span className="hero-precio">{precio(kitRegalo.precio)} <s>{precio(kitRegalo.antes)}</s></span>
              </div>
            </div>
            <p>El regalo perfecto para que prueben tres fragancias antes de elegir la suya.</p>
            <div className="actions">
              <a className="btn btn-wa" {...kit}>{user ? "Pedir kit por WhatsApp" : "Inicia sesión para pedir el kit"}</a>
              <a className="btn btn-light" href="#mas-vendidos">Ver perfumes</a>
            </div>
          </div>
          )}
        </div>
      </div>
      <button className="arrow prev" aria-label="Diapositiva anterior" onClick={() => ir(actual - 1)}><IcoIzq /></button>
      <button className="arrow next" aria-label="Diapositiva siguiente" onClick={() => ir(actual + 1)}><IcoDer /></button>
      <div className="hero-dots">
        {fondos.map((s, i) => (
          <button key={s.id} aria-label={`Ir a la diapositiva ${i + 1}`} className={i === actual ? "on" : ""} onClick={() => ir(i)} />
        ))}
      </div>
    </div>
  );
}
