import Link from "next/link";
import { Icono } from "@/components/icons/Icono";
import { Boton } from "@/components/ui/Boton";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { fechaLarga, textoCosto, type Carrera } from "@/domain/carreras";
import { aprobarCarrera, rechazarCarrera } from "@/server/carreras-acciones";

// Tarjeta de una carrera pendiente con las decisiones del grupo: aprobar, editar o rechazar.
export function TarjetaPendiente({ carrera }: { carrera: Carrera }) {
  return (
    <article className="flex flex-col gap-3 rounded-bloque border border-borde bg-superficie p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-base font-bold text-texto [overflow-wrap:anywhere]">
          {carrera.nombre}
        </h3>
        <Etiqueta tono="alerta">Pendiente · {carrera.origen}</Etiqueta>
      </div>
      <ul className="grid gap-1 text-sm text-texto-suave">
        <li>{fechaLarga(carrera.fecha)}</li>
        <li>{carrera.lugar}</li>
        <li>
          {carrera.distancia} · {textoCosto(carrera)}
        </li>
        <li>Fuente: {carrera.fuente}</li>
      </ul>
      <div className="flex flex-wrap gap-2">
        <form action={aprobarCarrera}>
          <input type="hidden" name="id" value={carrera.id} />
          <Boton type="submit" variante="primario">
            <Icono nombre="check" />
            Aprobar
          </Boton>
        </form>
        <form action={rechazarCarrera}>
          <input type="hidden" name="id" value={carrera.id} />
          <Boton type="submit" variante="peligro">
            <Icono nombre="cerrar" />
            Rechazar
          </Boton>
        </form>
        <Link
          href={`/pendientes/${carrera.id}/editar`}
          className="inline-flex min-h-11 items-center rounded-control px-3 text-sm font-semibold text-texto underline decoration-primario decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-foco"
        >
          Editar
        </Link>
      </div>
    </article>
  );
}
