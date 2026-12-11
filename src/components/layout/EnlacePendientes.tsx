import Link from "next/link";
import { Icono } from "@/components/icons/Icono";

// Enlace a Pendientes con cuántas carreras esperan revisión. Sin total, muestra un guion mientras carga.
export function EnlacePendientes({ total }: { total?: number }) {
  const cargado = total !== undefined;
  const texto =
    total === undefined
      ? "Pendientes"
      : total === 1
        ? "Pendientes: 1 carrera por revisar"
        : `Pendientes: ${total} carreras por revisar`;

  return (
    <Link
      href="/pendientes"
      aria-label={texto}
      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control border-2 border-tinta-texto/40 px-4 text-sm font-semibold text-tinta-texto transition-colors hover:bg-tinta-texto/10 focus-visible:outline-2 focus-visible:outline-foco"
    >
      <Icono nombre="bandeja" />
      Pendientes
      <span
        className={`grid min-w-6 place-items-center rounded-full px-1.5 text-xs font-extrabold ${
          cargado && total > 0
            ? "bg-acento text-acento-texto"
            : "bg-tinta-texto/20 text-tinta-texto"
        }`}
      >
        {cargado ? total : "-"}
      </span>
    </Link>
  );
}
