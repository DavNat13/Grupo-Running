import Link from "next/link";
import { Icono } from "@/components/icons/Icono";
import { Etiqueta } from "@/components/ui/Etiqueta";
import {
  mesCorto,
  textoCosto,
  textoHora,
  type Carrera,
} from "@/domain/carreras";
import type { Persona } from "@/domain/usuarios";
import type { VotoTexto } from "@/domain/votos";
import { VotosBotones } from "@/components/votos/VotosBotones";
import { AsistenciaPersonas } from "./AsistenciaPersonas";

type Props = {
  carrera: Carrera;
  personas: Persona[];
  votos: Record<string, VotoTexto>;
  miVoto: VotoTexto | null;
};

// Tarjeta de una carrera aprobada: fecha, datos clave, asistencia y acceso al detalle.
export function TarjetaCarrera({ carrera, personas, votos, miVoto }: Props) {
  const dia = Number(carrera.fecha.split("-")[2]);

  return (
    <article className="tarjeta-marca grid animate-subir grid-cols-[64px_minmax(0,1fr)] gap-4 rounded-tarjeta border border-borde bg-superficie p-4 pt-5 shadow-suave transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-media max-sm:grid-cols-[52px_minmax(0,1fr)] max-sm:gap-3 max-sm:p-3">
      <div
        aria-hidden="true"
        className="flex h-fit flex-col items-center rounded-control bg-acento py-2 text-acento-texto"
      >
        <span className="text-2xl font-bold leading-none">{dia}</span>
        <span className="mt-1 text-xs font-bold uppercase">
          {mesCorto(carrera.fecha)}
        </span>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-base font-bold leading-snug text-texto [overflow-wrap:anywhere]">
            {carrera.nombre}
          </h3>
          <Etiqueta tono="primario">{carrera.distancia}</Etiqueta>
        </div>

        <ul className="mt-3 grid gap-1.5 text-sm text-texto-suave">
          <li className="flex gap-2">
            <Icono nombre="pin" className="mt-0.5 text-primario-fuerte" />
            <span>{carrera.lugar}</span>
          </li>
          <li className="flex gap-2">
            <Icono nombre="reloj" className="mt-0.5 text-primario-fuerte" />
            <span>{textoHora(carrera.hora)}</span>
          </li>
          <li className="flex gap-2">
            <Icono nombre="etiqueta" className="mt-0.5 text-primario-fuerte" />
            <span>{textoCosto(carrera)}</span>
          </li>
        </ul>

        <div className="mt-4 border-t border-borde pt-3">
          <div className="mb-3">
            <VotosBotones carreraId={carrera.id} miVoto={miVoto} />
          </div>
          <AsistenciaPersonas personas={personas} votos={votos} />
        </div>

        <div className="mt-3 flex justify-end">
          <Link
            href={`/carreras/${carrera.id}`}
            className="inline-flex min-h-11 items-center gap-1 rounded-control px-3 text-sm font-semibold text-texto underline decoration-primario decoration-2 underline-offset-4 hover:bg-primario-suave focus-visible:outline-2 focus-visible:outline-foco"
          >
            Ver detalle
            <Icono nombre="flecha-derecha" />
          </Link>
        </div>
      </div>
    </article>
  );
}
