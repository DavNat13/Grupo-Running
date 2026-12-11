import Link from "next/link";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { Icono } from "@/components/icons/Icono";
import { BotonTema } from "@/components/layout/BotonTema";
import { NOMBRE_COOKIE_TEMA, temaDesde } from "@/domain/tema";

// Cabecera común de las pantallas protegidas: marca, cambio de tema y acciones de sesión.
export async function Cabecera({ acciones }: { acciones?: ReactNode }) {
  const tema = temaDesde((await cookies()).get(NOMBRE_COOKIE_TEMA)?.value);

  return (
    <header className="sticky top-0 z-30 border-b-2 border-borde-fuerte bg-tinta text-tinta-texto">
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
        <div className="flex items-center gap-2">
          <BotonTema temaInicial={tema} />
          {acciones}
        </div>
      </div>
    </header>
  );
}
