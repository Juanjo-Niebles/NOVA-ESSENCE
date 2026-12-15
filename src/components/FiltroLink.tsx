"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { aplicarFiltroAqui, urlFiltro, type Filtro } from "./filtros";

// Enlace que abre "Más vendidos" con un filtro ya puesto (desde cualquier página).
export default function FiltroLink({
  filtro, className, children, alTocar,
}: { filtro: Filtro; className?: string; children: ReactNode; alTocar?: () => void }) {
  const ruta = usePathname();
  return (
    <Link
      href={urlFiltro(filtro)}
      className={className}
      onClick={(e) => {
        alTocar?.();
        if (ruta === "/") {
          e.preventDefault();
          aplicarFiltroAqui(filtro);
        }
      }}
    >
      {children}
    </Link>
  );
}
