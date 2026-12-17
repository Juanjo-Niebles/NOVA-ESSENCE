"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { medir } from "@/lib/metricas";
import { urlIngreso } from "@/lib/ingreso";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import {
  enlaceWhatsapp, foto, nombreCompleto, precio, precioDecant, type Perfume,
} from "@/content/producto";
import { useCarrito } from "./Carrito";
import { IcoCheck, IcoCorazon, IcoWhatsapp } from "./Iconos";

type Modo = "botella" | "decant";
const pestanas = [["notas", "Notas olfativas"], ["desc", "Descripción"], ["decant", "Sobre los decants"], ["resenas", "Reseñas"]] as const;

export default function DetallePerfume({ p }: { p: Perfume }) {
  const { agregar, favoritos, alternarFavorito } = useCarrito();
  const { user } = useAuth();
  const fav = favoritos.includes(p.id);
  const nombre = nombreCompleto(p);
  // Solo las fotos de este perfume.
  const fotos = p.fotos;

  const [fotoActual, setFotoActual] = useState(0);

  // Las fotos cambian solas cada 7 segundos (si tocas una miniatura, el tiempo vuelve a empezar).
  // Métrica: qué perfumes se miran más
  useEffect(() => {
    medir("perfume_visto", { perfume_id: p.id, perfume: nombreCompleto(p) });
  }, [p]);

  useEffect(() => {
    if (fotos.length < 2) return;
    const t = setTimeout(() => setFotoActual((a) => (a + 1) % fotos.length), 7000);
    return () => clearTimeout(t);
  }, [fotoActual, fotos.length]);
  const [modo, setModo] = useState<Modo>("botella");
  const [ml, setMl] = useState(p.ml);
  const [cantidad, setCantidad] = useState(1);
  const [pestana, setPestana] = useState<string>("notas");

  const opciones = modo === "botella"
      ? [{ ml: p.ml, etiqueta: `${p.ml} ML`, precio: p.precio }]
      : [3, 5, 10].map((m) => ({ ml: m, etiqueta: `${m} ML`, precio: precioDecant(p, m) }));
  const actual = opciones.find((o) => o.ml === ml) ?? opciones[opciones.length - 1];
  const enOferta = modo === "botella" && !!p.antes;
  const variante = `${modo === "botella" ? "Botella" : "Decant"} ${actual.etiqueta}`;
  const mensaje = `Hola NOVA ESSENCE, quiero comprar: ${cantidad} × ${nombre} (${variante}) — ${precio(actual.precio * cantidad)}`;

  const cambiarModo = (m: Modo) => { setModo(m); setMl(m === "botella" ? p.ml : 5); };

  return (
    <>
      <div className="pdp">
        <div className="gallery">
          <div className="main">
            {p.antes && <span className="tag">Oferta</span>}
            <img src={foto(fotos[fotoActual], 1100)} alt={nombre} />
          </div>
          {fotos.length > 1 && (
            <div className="thumbs">
              {fotos.map((id, i) => (
                <button key={id} aria-label={`Ver imagen ${i + 1}`} className={i === fotoActual ? "on" : ""} onClick={() => setFotoActual(i)}>
                  <img src={foto(id, 300)} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="info">
          <div className="brand">{p.marca}</div>
          <div className="pdp-title">
            <h1>{nombre}</h1>
            <button className={`fav-pdp${fav ? " on" : ""}`} aria-label={fav ? "Quitar de favoritos" : "Guardar en favoritos"} aria-pressed={fav} onClick={() => alternarFavorito(p.id)}>
              <IcoCorazon />
            </button>
          </div>
          <div className="rating"><span className="stars" aria-hidden>★★★★★</span><span>{p.tipo}</span></div>
          <div className="pills">{p.notas.map((n) => <span key={n} className="pill">{n}</span>)}</div>

          {(
            <div>
              <div className="opt-label">Presentación</div>
              <div className="seg" role="group" aria-label="Presentación">
                <button className={modo === "botella" ? "on" : ""} aria-pressed={modo === "botella"} onClick={() => cambiarModo("botella")}>
                  Botella completa<small>Original sellada</small>
                </button>
                <button className={modo === "decant" ? "on" : ""} aria-pressed={modo === "decant"} onClick={() => cambiarModo("decant")}>
                  Decant<small>Muestra en atomizador</small>
                </button>
              </div>
            </div>
          )}

          <div>
            <div className="opt-label">Tamaño <span>{modo === "decant" ? "· atomizador de vidrio" : ""}</span></div>
            <div className="chips" role="group" aria-label="Tamaño">
              {opciones.map((o) => (
                <button key={o.ml} className={o.ml === actual.ml ? "on" : ""} aria-pressed={o.ml === actual.ml} onClick={() => setMl(o.ml)}>{o.etiqueta}</button>
              ))}
            </div>
          </div>

          <div className="pdp-price">
            <b className={enOferta ? "sale" : ""}>{precio(actual.precio)}</b>
            {enOferta && p.antes && <s>{precio(p.antes)}</s>}
            <em>{variante}</em>
          </div>

          <div className="buy">
            <div className="qty">
              <button aria-label="Menos" onClick={() => setCantidad(Math.max(1, cantidad - 1))}>−</button>
              <span>{cantidad}</span>
              <button aria-label="Más" onClick={() => setCantidad(cantidad + 1)}>+</button>
            </div>
            <button
              className="btn btn-dark"
              onClick={() => agregar({ id: p.id, nombre, variante, precio: actual.precio, cantidad, foto: p.fotos[0] })}
            >
              Agregar al carrito
            </button>
          </div>
          {user ? (
            <a className="btn btn-wa" href={enlaceWhatsapp(mensaje)} target="_blank" rel="noopener noreferrer">
              <IcoWhatsapp width={20} height={20} fill="#fff" /> Comprar por WhatsApp
            </a>
          ) : (
            <a className="btn btn-wa" href={urlIngreso(`/producto/${p.id}`)}>
              <IcoWhatsapp width={20} height={20} fill="#fff" /> Inicia sesión para comprar
            </a>
          )}

          <ul className="assure">
            <li><IcoCheck />Producto 100% original, con garantía de autenticidad</li>
            <li><IcoCheck />Envío a todo el país en 2 a 5 días hábiles</li>
            <li><IcoCheck />Paga al recibir (contra entrega)</li>
          </ul>
        </div>
      </div>

      <div className="tabs" role="tablist">
        {pestanas.map(([id, t]) => (
          <button key={id} role="tab" aria-selected={pestana === id} className={pestana === id ? "on" : ""} onClick={() => setPestana(id)}>{t}</button>
        ))}
      </div>
      {pestana === "notas" && (
        <div className="panel on">
          <div className="pyramid">
            <div className="layer"><small>Salida</small><h4>Primeros minutos</h4><p>{p.salida}</p></div>
            <div className="layer"><small>Corazón</small><h4>Primeras horas</h4><p>{p.corazon}</p></div>
            <div className="layer"><small>Fondo</small><h4>Lo que perdura</h4><p>{p.fondo}</p></div>
          </div>
          {(
            <div className="meters">
              <div className="meter"><span>Duración</span><div className="bar"><i style={{ width: `${p.duracion}%` }} /></div></div>
              <div className="meter"><span>Estela</span><div className="bar"><i style={{ width: `${p.estela}%` }} /></div></div>
              <div className="meter"><span>Ideal para</span><div style={{ marginTop: 4 }}>{p.temporada}</div></div>
            </div>
          )}
        </div>
      )}
      {pestana === "desc" && <div className="panel on"><p style={{ maxWidth: 720, fontSize: 17, color: "#444" }}>{p.descripcion}</p></div>}
      {pestana === "decant" && (
        <div className="panel on">
          <p style={{ maxWidth: 720, fontSize: 17, color: "#444" }}>
            Nuestros decants se envasan a partir del frasco original en atomizadores de vidrio, rotulados con el nombre de la fragancia. Son ideales para probar un perfume varios días antes de comprar la botella, o para llevar en el bolso.
          </p>
        </div>
      )}
      {pestana === "resenas" && (
        <div className="panel on"><p style={{ color: "var(--muted)" }}>Aún no hay reseñas para este producto. ¡Sé el primero en opinar después de tu compra!</p></div>
      )}
    </>
  );
}
