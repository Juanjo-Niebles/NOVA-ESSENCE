import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { producto } from "@/content/producto";
import { AuthKitProvider } from "@workos-inc/authkit-nextjs/components";
import { CarritoProvider } from "@/components/Carrito";
import Encabezado from "@/components/Encabezado";
import PiePagina from "@/components/PiePagina";
import AsesoraVoz from "@/components/AsesoraVoz";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
});
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${producto.nombre} · Perfumes originales y decants`,
  description: producto.subtitulo,
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <AuthKitProvider>
          <CarritoProvider>
            <Encabezado />
            {children}
            <PiePagina />
            <AsesoraVoz />
          </CarritoProvider>
        </AuthKitProvider>
      </body>
    </html>
  );
}
