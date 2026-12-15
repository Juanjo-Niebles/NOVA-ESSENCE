import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { nombreCompleto, perfumes } from "@/content/producto";
import DetallePerfume from "@/components/DetallePerfume";
import TarjetaPerfume from "@/components/TarjetaPerfume";

export async function generateStaticParams() {
  return perfumes.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/producto/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = perfumes.find((x) => x.id === id);
  return p ? { title: `${nombreCompleto(p)} · NOVA ESSENCE`, description: p.descripcion } : {};
}

const categoria = { hombre: "Hombres", mujer: "Mujeres", unisex: "Decants" };

export default async function Producto({ params }: PageProps<"/producto/[id]">) {
  const { id } = await params;
  const p = perfumes.find((x) => x.id === id);
  if (!p) notFound();

  return (
    <main className="wrap">
      <nav className="crumbs" aria-label="Ruta">
        <Link href="/">Inicio</Link> › <Link href="/#categorias">{categoria[p.genero]}</Link> › <span>{nombreCompleto(p)}</span>
      </nav>

      <DetallePerfume key={p.id} p={p} />

      <section style={{ paddingTop: 40 }}>
        <div className="section-head"><h2>También te puede gustar</h2></div>
        <div className="rail">
          {perfumes.filter((x) => x.id !== p.id).slice(0, 4).map((x) => <TarjetaPerfume key={x.id} p={x} />)}
        </div>
      </section>
    </main>
  );
}
