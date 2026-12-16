import { createFileRoute } from "@tanstack/react-router";
import { Brand } from "@/components/Brand";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/cigarrillos")({
  head: () => ({ meta: [{ title: "Cigarrillos | El Precio Mayorista" }] }),
  component: TobaccoInformation,
});

function TobaccoInformation() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b-4 border-highlight bg-header py-4 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4"><Brand small /></div>
      </header>
      <main className="mx-auto max-w-xl px-5 py-12">
        <h1 className="font-display text-3xl font-black text-primary">Cigarrillos</h1>
        <p className="mt-5 font-semibold">Prohibida la venta de productos de tabaco a menores de 18 años.</p>
        <p className="mt-3 leading-7">El catálogo público no admite pedidos de tabaco. Si tu carrito tenía uno de estos artículos, retiralo para continuar con los demás productos.</p>
        <a className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 font-bold text-primary-foreground" href="/"><ArrowLeft size={18} /> Volver al catálogo</a>
      </main>
    </div>
  );
}
