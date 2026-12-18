"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { foto, nombreCompleto, perfumes, precio, producto } from "@/content/producto";
import { useCarrito } from "./Carrito";
import FiltroLink from "./FiltroLink";
import { buscarPerfumes } from "./filtros";
import { urlIngreso } from "@/lib/ingreso";
import { IcoBolsa, IcoBuscar, IcoCorazon, IcoMenu, IcoUsuario } from "./Iconos";

// Menú principal: cada opción abre "Más vendidos" con su filtro (o la sección de decants).
const menu: [string, string][] = [
  ["OFERTAS", "ofertas"],
  ["VER TODOS", "todos"],
  ["HOMBRES", "hombre"],
  ["MUJERES", "mujer"],
  ["DECANTS (MUESTRAS)", "decants"],
  ["ÁRABES", "arabe"],
  ["DISEÑADOR", "disenador"],
];

export default function Encabezado() {
  const { items, abrir, favoritos, abrirFavoritos } = useCarrito();
  const { user } = useAuth();
  const router = useRouter();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [buscar, setBuscar] = useState(false);
  const [consulta, setConsulta] = useState("");
  const cantidad = items.reduce((s, i) => s + i.cantidad, 0);
  const resultados = buscarPerfumes(perfumes, consulta);

  const cerrarBusqueda = () => { setBuscar(false); setConsulta(""); };
  const abrirPerfume = (id: string) => { cerrarBusqueda(); router.push(`/producto/${id}`); };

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
            <button className="icon-btn" aria-label="Buscar" aria-expanded={buscar} onClick={() => (buscar ? cerrarBusqueda() : setBuscar(true))}><IcoBuscar /></button>
            {user ? (
              <Link className="icon-btn icon-cuenta" href="/mi-cuenta" aria-label="Mi cuenta"><IcoUsuario /><span className="cuenta-nombre">{user.firstName || "Mi cuenta"}</span></Link>
            ) : (
              /* Enlace normal (no Link) para que el inicio de sesión empiece al tocarlo */
              <a className="icon-btn" href="/sign-in" aria-label="Iniciar sesión"><IcoUsuario /></a>
            )}
            <button className="icon-btn" aria-label="Favoritos" onClick={abrirFavoritos}>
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
          <input
            id="q"
            type="search"
            placeholder="Busca por perfume, marca o nota…"
            autoComplete="off"
            value={consulta}
            ref={(el) => { if (el && buscar) el.focus(); }}
            onChange={(e) => setConsulta(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && resultados[0]) abrirPerfume(resultados[0].id);
              if (e.key === "Escape") cerrarBusqueda();
            }}
          />
          {consulta.trim() && (
            <div className="search-results" role="listbox" aria-label="Resultados de búsqueda">
              {resultados.length === 0 ? (
                <p className="search-empty">No encontramos ese perfume. Escríbenos por WhatsApp y te lo conseguimos.</p>
              ) : (
                resultados.map((p) => (
                  <Link key={p.id} href={`/producto/${p.id}`} className="search-item" role="option" aria-selected={false} onClick={cerrarBusqueda}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={foto(p.fotos[0], 120)} alt="" />
                    <span className="n">{nombreCompleto(p)}</span>
                    <b>{precio(p.precio)}</b>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>
        <nav className={`nav${menuAbierto ? " open" : ""}`} aria-label="Principal">
          {menu.map(([t, f]) =>
            f === "decants" ? (
              <Link key={t} href="/#decants" onClick={() => setMenuAbierto(false)}>{t}</Link>
            ) : (
              <FiltroLink key={t} filtro={f} alTocar={() => setMenuAbierto(false)}>{t}</FiltroLink>
            ),
          )}
          {/* En el celular, la cuenta también está en el menú para que se encuentre fácil. */}
          {user ? (
            <Link className="nav-cuenta" href="/mi-cuenta" onClick={() => setMenuAbierto(false)}>Mi cuenta · Mis pedidos</Link>
          ) : (
            <a className="nav-cuenta" href={urlIngreso("/mi-cuenta")}>Iniciar sesión · Mis pedidos</a>
          )}
        </nav>
      </header>
    </>
  );
}
