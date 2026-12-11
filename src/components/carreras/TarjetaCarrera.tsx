import Link from "next/link";
import { Icono } from "@/components/icons/Icono";
import {
  fechaLarga,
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

// Dorsal de carrera: la fecha va en una franja oscura, y el resto de los datos en una ficha separada por una línea perforada.
export function TarjetaCarrera({ carrera, personas, votos, miVoto }: Props) {
  const dia = Number(carrera.fecha.split("-")[2]);
  const diaSemana = fechaLarga(carrera.fecha).split(" ")[0]?.slice(0, 3) ?? "";

  return (
    <article className="grid grid-cols-[84px_minmax(0,1fr)] overflow-hidden rounded-tarjeta bg-superficie shadow-suave ring-1 ring-borde max-sm:grid-cols-[68px_minmax(0,1fr)]">
      <aside
        aria-hidden="true"
        className="flex flex-col items-center justify-between gap-2 bg-tinta py-5 text-tinta-texto max-sm:py-4"
      >
        <span className="font-display text-5xl leading-none font-extrabold text-acento max-sm:text-4xl">
          {dia}
        </span>
        <span className="text-sm font-semibold">{mesCorto(carrera.fecha)}</span>
        <span className="text-xs text-tinta-texto/70">{diaSemana}</span>
      </aside>

      <div className="relative min-w-0 border-l-2 border-dashed border-borde p-5 max-sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight font-bold text-texto [overflow-wrap:anywhere]">
            {carrera.nombre}
          </h3>
          <span className="rounded-control bg-primario px-2.5 py-1 text-sm font-semibold text-primario-texto">
            {carrera.distancia}
          </span>
        </div>

        <dl className="mt-4 grid gap-2 text-sm text-texto-suave">
          <div className="flex items-center gap-2">
            <Icono nombre="pin" className="text-primario-fuerte" />
            <dd className="text-texto">{carrera.lugar}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Icono nombre="reloj" className="text-primario-fuerte" />
            <dd className="text-texto">{textoHora(carrera.hora)}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Icono nombre="etiqueta" className="text-primario-fuerte" />
            <dd className="text-texto">{textoCosto(carrera)}</dd>
          </div>
        </dl>

        <div className="mt-5 border-t border-borde pt-4">
          <div className="mb-3">
            <VotosBotones carreraId={carrera.id} miVoto={miVoto} />
          </div>
          <AsistenciaPersonas personas={personas} votos={votos} />
        </div>

        <div className="mt-4 flex justify-end">
          <Link
            href={`/carreras/${carrera.id}`}
            className="inline-flex min-h-11 items-center gap-1 rounded-control px-3 text-sm font-semibold text-texto underline decoration-primario decoration-2 underline-offset-4 hover:bg-primario-suave focus-visible:outline-2 focus-visible:outline-foco"
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
