"use client";

import Link from "next/link";
import { useState } from "react";
import { producto } from "@/content/producto";
import { useCarrito } from "./Carrito";
import { IcoBolsa, IcoBuscar, IcoCorazon, IcoMenu, IcoUsuario } from "./Iconos";

const menu: [string, string][] = [
  ["OFERTAS", "/#mas-vendidos"],
  ["VER TODOS", "/#mas-vendidos"],
  ["LO NUEVO", "/#mas-vendidos"],
  ["HOMBRES", "/#categorias"],
  ["MUJERES", "/#categorias"],
  ["DECANTS (MUESTRAS)", "/#decants"],
  ["ÁRABES", "/#colecciones"],
  ["DISEÑADOR", "/#colecciones"],
  ["TIENDAS", "/#contacto"],
];

export default function Encabezado() {
  const { items, abrir, favoritos } = useCarrito();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [buscar, setBuscar] = useState(false);
  const cantidad = items.reduce((s, i) => s + i.cantidad, 0);

  return (
    <>
      <div className="announce">{producto.anuncio}</div>
      <header className="header">
        <div className="header-top">
          <div>
            <button className="icon-btn menu-toggle" aria-label="Abrir menú" aria-expanded={menuAbierto} onClick={() => setMenuAbierto(!menuAbierto)}>
              <IcoMenu />
            </button>
          </div>
          <Link className="logo" href="/" aria-label="NOVA ESSENCE, inicio">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="NOVA ESSENCE" />
          </Link>
          <div className="icons">
            <button className="icon-btn" aria-label="Buscar" onClick={() => setBuscar(!buscar)}><IcoBuscar /></button>
            <button className="icon-btn" aria-label="Mi cuenta"><IcoUsuario /></button>
            <button className="icon-btn" aria-label="Favoritos">
              <IcoCorazon />
              {favoritos.length > 0 && <span className="badge">{favoritos.length}</span>}
            </button>
            <button className="icon-btn" aria-label="Carrito" onClick={abrir}>
              <IcoBolsa />
              <span className="badge">{cantidad}</span>
            </button>
          </div>
        </div>
        <div className={`search-bar${buscar ? " open" : ""}`}>
          <label className="sr-only" htmlFor="q">Buscar perfume</label>
          <input id="q" type="search" placeholder="Busca por perfume, marca o nota…" />
        </div>
        <nav className={`nav${menuAbierto ? " open" : ""}`} aria-label="Principal">
          {menu.map(([t, u]) => (
            <Link key={t} href={u} onClick={() => setMenuAbierto(false)}>{t}</Link>
          ))}
        </nav>
      </header>
    </>
  );
}
