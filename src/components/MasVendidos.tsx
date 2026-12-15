"use client";

import { useEffect, useRef, useState } from "react";
import { perfumes } from "@/content/producto";
import TarjetaPerfume from "./TarjetaPerfume";
import { IcoDer, IcoIzq } from "./Iconos";
import { cumpleFiltro, familias, type Filtro } from "./filtros";

const filtros: [Filtro, string][] = [["todos", "Todos"], ["hombre", "Hombre"], ["mujer", "Mujer"], ["arabe", "Árabes"], ["disenador", "Diseñador"], ["ofertas", "Ofertas"]];

export default function MasVendidos() {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const riel = useRef<HTMLDivElement>(null);

  // Si llegamos con un filtro en el link (por ejemplo desde el menú en otra página), lo aplicamos.
  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get("f");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (f) setFiltro(f);
  }, []);

  // El menú, las categorías y las familias cambian este filtro sin recargar la página.
  useEffect(() => {
    const f = (e: Event) => setFiltro((e as CustomEvent<Filtro>).detail);
    window.addEventListener("nova:filtro", f);
    return () => window.removeEventListener("nova:filtro", f);
  }, []);

  const lista = perfumes.filter((p) => cumpleFiltro(p, filtro));
  const familia = filtro.startsWith("nota:") ? familias[filtro.slice(5)] : undefined;
  const mover = (dir: number) => riel.current?.scrollBy({ left: dir * riel.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section id="mas-vendidos" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head-row">
          <div>
            <div className="eyebrow">Favoritos de nuestros clientes</div>
            <h2 className="h2">Más vendidos</h2>
          </div>
          <div className="filters">
            {filtros.map(([f, t]) => (
              <button key={f} className={filtro === f ? "on" : ""} aria-pressed={filtro === f} onClick={() => setFiltro(f)}>{t}</button>
            ))}
          </div>
        </div>
        {familia && (
          <p className="filtro-activo">
            Familia: <b>{familia.nombre}</b> · {lista.length} perfumes{" "}
            <button onClick={() => setFiltro("todos")}>Ver todos</button>
          </p>
        )}
        <div className="rail-wrap">
          <button className="arrow prev" aria-label="Productos anteriores" onClick={() => mover(-1)}><IcoIzq /></button>
          <div className="rail" ref={riel}>
            {lista.map((p) => <TarjetaPerfume key={p.id} p={p} />)}
          </div>
          <button className="arrow next" aria-label="Más productos" onClick={() => mover(1)}><IcoDer /></button>
        </div>
      </div>
    </section>
  );
}
