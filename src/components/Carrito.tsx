"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { enlaceWhatsapp, foto, precio } from "@/content/producto";
import { IcoCerrar, IcoWhatsapp } from "./Iconos";

export type ItemCarrito = { id: string; nombre: string; variante: string; precio: number; cantidad: number; foto: string };

type Ctx = {
  items: ItemCarrito[];
  agregar: (item: ItemCarrito) => void;
  quitar: (i: number) => void;
  abrir: () => void;
  favoritos: string[];
  alternarFavorito: (id: string) => void;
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
  const [abierto, setAbierto] = useState(false);
  const [aviso, setAviso] = useState("");
  const cargado = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // El carrito se guarda en el navegador para no perderlo al cambiar de página.
  useEffect(() => {
    try {
      const guardado = localStorage.getItem("nova-cart");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (guardado) setItems(JSON.parse(guardado));
    } catch {}
    cargado.current = true;
  }, []);
  useEffect(() => {
    if (cargado.current) localStorage.setItem("nova-cart", JSON.stringify(items));
  }, [items]);

  const agregar = (item: ItemCarrito) => {
    setItems((prev) => {
      const igual = prev.find((i) => i.id === item.id && i.variante === item.variante);
      return igual
        ? prev.map((i) => (i === igual ? { ...i, cantidad: i.cantidad + item.cantidad } : i))
        : [...prev, item];
    });
    setAviso(`Agregado: ${item.nombre} · ${item.variante}`);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAviso(""), 2200);
  };
  const quitar = (k: number) => setItems((prev) => prev.filter((_, i) => i !== k));
  const alternarFavorito = (id: string) =>
    setFavoritos((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const total = items.reduce((s, i) => s + i.cantidad * i.precio, 0);
  const mensaje =
    "Hola NOVA ESSENCE, quiero hacer este pedido:\n" +
    items.map((i) => `• ${i.cantidad} × ${i.nombre} (${i.variante}) — ${precio(i.precio)}`).join("\n") +
    `\nTotal: ${precio(total)}`;

  return (
    <CarritoCtx.Provider value={{ items, agregar, quitar, abrir: () => setAbierto(true), favoritos, alternarFavorito }}>
      {children}
      <div className={`overlay${abierto ? " open" : ""}`} onClick={() => setAbierto(false)} />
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
