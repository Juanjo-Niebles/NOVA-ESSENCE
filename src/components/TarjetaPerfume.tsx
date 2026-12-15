"use client";

import Link from "next/link";
import { foto, nombreCompleto, precio, type Perfume } from "@/content/producto";
import { useCarrito } from "./Carrito";
import { IcoCorazon } from "./Iconos";

export default function TarjetaPerfume({ p }: { p: Perfume }) {
  const { agregar, favoritos, alternarFavorito } = useCarrito();
  const fav = favoritos.includes(p.id);
  const url = `/producto/${p.id}`;

  return (
    <article className="card">
      {p.antes && <span className="tag">Oferta</span>}
      <button className={`fav${fav ? " on" : ""}`} aria-label={`Agregar ${p.nombre} a favoritos`} aria-pressed={fav} onClick={() => alternarFavorito(p.id)}>
        <IcoCorazon />
      </button>
      <Link href={url} className="ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={foto(p.fotos[0], 700)} alt={nombreCompleto(p)} loading="lazy" />
      </Link>
      <div className="body">
        <div className="brand">{p.marca}</div>
        <h3 className="name"><Link href={url}>{nombreCompleto(p)}</Link></h3>
        <div className="pills">{p.notas.map((n) => <span key={n} className="pill">{n}</span>)}</div>
        <div className="price">
          {p.kit ? "3 × 5 ML" : "100 ML"}{" "}
          {p.antes ? (<><b className="sale">{precio(p.precio)}</b><s>{precio(p.antes)}</s></>) : <b>{precio(p.precio)}</b>}
        </div>
        <div className="decant-from">{p.decant ? `o decant desde ${precio(p.decant)}` : "Arma tu kit"}</div>
        <button
          className="btn btn-dark"
          onClick={() => agregar({ id: p.id, nombre: nombreCompleto(p), variante: p.kit ? "Kit 3 × 5 ML" : "Botella 100 ML", precio: p.precio, cantidad: 1, foto: p.fotos[0] })}
        >
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}
