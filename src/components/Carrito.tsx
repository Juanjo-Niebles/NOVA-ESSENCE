"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { enlaceWhatsapp, foto, nombreCompleto, perfumes, precio } from "@/content/producto";
import { IcoCerrar, IcoWhatsapp } from "./Iconos";

export type ItemCarrito = { id: string; nombre: string; variante: string; precio: number; cantidad: number; foto: string };

type Ctx = {
  items: ItemCarrito[];
  agregar: (item: ItemCarrito) => void;
  quitar: (i: number) => void;
  abrir: () => void;
  favoritos: string[];
  alternarFavorito: (id: string) => void;
  abrirFavoritos: () => void;
  avisar: (mensaje: string) => void;
};

const CarritoCtx = createContext<Ctx | null>(null);
export const useCarrito = () => {
  const c = useContext(CarritoCtx);
  if (!c) throw new Error("useCarrito debe usarse dentro de <CarritoProvider>");
  return c;
};

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [panel, setPanel] = useState<"carrito" | "favoritos" | null>(null);
  const abierto = panel === "carrito";
  const setAbierto = (v: boolean) => setPanel(v ? "carrito" : null);
  const [aviso, setAviso] = useState("");
  const cargado = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // El carrito y los favoritos se guardan en el navegador para no perderlos al cambiar de página.
  useEffect(() => {
    try {
      const guardado = localStorage.getItem("nova-cart");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (guardado) setItems(JSON.parse(guardado));
      const favs = localStorage.getItem("nova-favs");
      if (favs) setFavoritos(JSON.parse(favs));
    } catch {}
    cargado.current = true;
  }, []);
  useEffect(() => {
    if (cargado.current) localStorage.setItem("nova-cart", JSON.stringify(items));
  }, [items]);
  useEffect(() => {
    if (cargado.current) localStorage.setItem("nova-favs", JSON.stringify(favoritos));
  }, [favoritos]);

  const avisar = (mensaje: string) => {
    setAviso(mensaje);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAviso(""), 2600);
  };

  const agregar = (item: ItemCarrito) => {
    setItems((prev) => {
      const igual = prev.find((i) => i.id === item.id && i.variante === item.variante);
      return igual
        ? prev.map((i) => (i === igual ? { ...i, cantidad: i.cantidad + item.cantidad } : i))
        : [...prev, item];
    });
    avisar(`Agregado: ${item.nombre} · ${item.variante}`);
  };
  const quitar = (k: number) => setItems((prev) => prev.filter((_, i) => i !== k));
  const alternarFavorito = (id: string) => {
    const quitarlo = favoritos.includes(id);
    setFavoritos((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
    avisar(quitarlo ? "Quitado de favoritos" : "Guardado en favoritos ♡");
  };
  const listaFavoritos = favoritos.map((id) => perfumes.find((p) => p.id === id)).filter((p) => p !== undefined);

  const total = items.reduce((s, i) => s + i.cantidad * i.precio, 0);
  const mensaje =
    "Hola NOVA ESSENCE, quiero hacer este pedido:\n" +
    items.map((i) => `• ${i.cantidad} × ${i.nombre} (${i.variante}) — ${precio(i.precio)}`).join("\n") +
    `\nTotal: ${precio(total)}`;

  return (
    <CarritoCtx.Provider value={{ items, agregar, quitar, abrir: () => setAbierto(true), favoritos, alternarFavorito, abrirFavoritos: () => setPanel("favoritos"), avisar }}>
      {children}
      <div className={`overlay${panel ? " open" : ""}`} onClick={() => setPanel(null)} />
      <aside className={`drawer${panel === "favoritos" ? " open" : ""}`} aria-label="Tus favoritos" aria-hidden={panel !== "favoritos"}>
        <div className="drawer-head">
          <h3>Tus favoritos</h3>
          <button className="icon-btn" aria-label="Cerrar favoritos" onClick={() => setPanel(null)}>
            <IcoCerrar />
          </button>
        </div>
        <div className="drawer-items">
          {listaFavoritos.length === 0 ? (
            <p className="empty">Aún no tienes favoritos. Toca el ♡ de un perfume para guardarlo.</p>
          ) : (
            listaFavoritos.map((p) => (
              <div className="ci" key={p.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={foto(p.fotos[0], 200)} alt="" />
                <div>
                  <div className="n">{nombreCompleto(p)}</div>
                  <div className="v">{precio(p.precio)} · decant desde {precio(p.decant)}</div>
                  <Link className="ver" href={`/producto/${p.id}`} onClick={() => setPanel(null)}>Ver perfume</Link>
                </div>
                <button onClick={() => alternarFavorito(p.id)}>Quitar</button>
              </div>
            ))
          )}
        </div>
        <div className="drawer-foot">
          <button className="btn" onClick={() => setPanel(null)}>Seguir comprando</button>
        </div>
      </aside>
      <aside className={`drawer${abierto ? " open" : ""}`} aria-label="Carrito de compras" aria-hidden={!abierto}>
        <div className="drawer-head">
          <h3>Tu carrito</h3>
          <button className="icon-btn" aria-label="Cerrar carrito" onClick={() => setAbierto(false)}>
            <IcoCerrar />
          </button>
        </div>
        <div className="drawer-items">
          {items.length === 0 ? (
            <p className="empty">Tu carrito está vacío.</p>
          ) : (
            items.map((i, k) => (
              <div className="ci" key={`${i.id}-${i.variante}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={foto(i.foto, 200)} alt="" />
                <div>
                  <div className="n">{i.nombre}</div>
                  <div className="v">{i.variante} · {i.cantidad} × {precio(i.precio)}</div>
                </div>
                <button onClick={() => quitar(k)}>Quitar</button>
              </div>
            ))
          )}
        </div>
        <div className="drawer-foot">
          <div className="total"><span>Subtotal</span><b>{precio(total)}</b></div>
          <a className="btn btn-wa" href={enlaceWhatsapp(mensaje)} target="_blank" rel="noopener noreferrer">
            <IcoWhatsapp width={20} height={20} fill="#fff" /> Finalizar pedido por WhatsApp
          </a>
          <button className="btn" onClick={() => setAbierto(false)}>Seguir comprando</button>
        </div>
      </aside>
      <div className={`toast${aviso ? " show" : ""}`} role="status">{aviso}</div>
    </CarritoCtx.Provider>
  );
}
