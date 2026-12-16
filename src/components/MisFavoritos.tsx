"use client";

import Link from "next/link";
import { perfumes } from "@/content/producto";
import { useCarrito } from "./Carrito";
import TarjetaPerfume from "./TarjetaPerfume";

// Los favoritos de la persona (por ahora guardados en este navegador; en la Capa 3 irán a la base de datos).
export default function MisFavoritos() {
  const { favoritos } = useCarrito();
  const lista = perfumes.filter((p) => favoritos.includes(p.id));

  if (lista.length === 0) {
    return (
      <p className="cuenta-vacio">
        Aún no tienes favoritos. Toca el ♡ de un perfume para guardarlo. <Link href="/#mas-vendidos">Ver perfumes</Link>
      </p>
    );
  }

  return (
    <div className="cuenta-favs">
      {lista.map((p) => (
        <TarjetaPerfume key={p.id} p={p} />
      ))}
    </div>
  );
}
