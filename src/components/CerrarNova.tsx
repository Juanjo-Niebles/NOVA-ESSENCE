"use client";

import { useEffect, useState } from "react";

// En el celular, Nova ocupa toda la pantalla y su botón para salir es un "–" muy pequeño.
// Este botón grande aparece solo mientras Nova está abierta en el celular y la cierra
// sin salir de la página.
export default function CerrarNova() {
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    const revisar = () => {
      const raiz = document.querySelector("elevenlabs-convai")?.shadowRoot;
      // Nova abierta = se ve la caja para escribirle.
      const hayChat = !!raiz?.querySelector("textarea");
      setAbierta(hayChat && window.innerWidth < 768);
    };
    const reloj = window.setInterval(revisar, 400);
    return () => window.clearInterval(reloj);
  }, []);

  if (!abierta) return null;

  return (
    <button
      type="button"
      className="cerrar-nova"
      onClick={() => {
        document.dispatchEvent(
          new CustomEvent("elevenlabs-agent:expand", { detail: { action: "collapse" } }),
        );
        setAbierta(false);
      }}
    >
      ✕ Cerrar
    </button>
  );
}
