import Link from "next/link";
import type { ReactNode } from "react";
import { Icono } from "@/components/icons/Icono";

// Cabecera común de las pantallas protegidas: marca, navegación y acciones de sesión.
export function Cabecera({ acciones }: { acciones?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b-4 border-acento bg-tinta text-tinta-texto">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-tinta-texto"
        >
          <span className="grid size-9 place-items-center rounded-control bg-acento text-acento-texto">
            <Icono nombre="correr" />
          </span>
          <span>Carreras Puerto Montt</span>
        </Link>
        <div className="flex items-center gap-2">{acciones}</div>
      </div>
    </header>
  );
}
