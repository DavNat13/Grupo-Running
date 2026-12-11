import Link from "next/link";
import { Icono } from "@/components/icons/Icono";
import { contarPendientes } from "@/server/carreras-gestion";

// Botón Pendientes con cuántas carreras esperan la decisión del grupo.
export async function EnlacePendientes() {
  const total = await contarPendientes();
  const texto =
    total === 1 ? "1 carrera por revisar" : `${total} carreras por revisar`;

  return (
    <Link
      href="/pendientes"
      aria-label={`Pendientes: ${texto}`}
      className="inline-flex min-h-11 items-center gap-2 rounded-control border-2 border-texto px-4 text-sm font-semibold text-texto transition-colors hover:bg-acento focus-visible:outline-2 focus-visible:outline-foco"
    >
      <Icono nombre="bandeja" />
      Pendientes
      <span
        className={`grid min-w-6 place-items-center rounded-full px-1.5 text-xs font-extrabold ${total > 0 ? "bg-acento text-acento-texto" : "bg-superficie-alt text-texto-suave"}`}
      >
        {total}
      </span>
    </Link>
  );
}
