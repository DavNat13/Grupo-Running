import Link from "next/link";
import type { ReactNode } from "react";
import { Icono } from "@/components/icons/Icono";

// Cabecera común de las pantallas protegidas: marca, navegación y acciones de sesión.
export function Cabecera({ acciones }: { acciones?: ReactNode }) {
  return (
    <header className="vidrio sticky top-0 z-30 border-b border-borde/70">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-texto">
          <span className="grid size-9 place-items-center rounded-control bg-primario text-primario-texto">
            <Icono nombre="correr" />
          </span>
          <span>Carreras Puerto Montt</span>
        </Link>
        <div className="flex items-center gap-2">{acciones}</div>
      </div>
    </header>
  );
}
