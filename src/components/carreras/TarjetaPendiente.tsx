import Link from "next/link";
import type { ReactNode } from "react";
import { Icono } from "@/components/icons/Icono";
import type { NombreIcono } from "@/components/icons/trazos";
import { BotonEnvio } from "@/components/ui/BotonEnvio";
import {
  enlaceSeguro,
  fechaLarga,
  textoCosto,
  textoHora,
  type Carrera,
  type OrigenCarrera,
} from "@/domain/carreras";
import { aprobarCarrera, rechazarCarrera } from "@/server/carreras-acciones";

const ORIGEN: Record<OrigenCarrera, string> = {
  bot: "Encontrada por el bot",
  manual: "Cargada a mano",
  texto: "Desde un texto pegado",
};

const MESES = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

function Dato({
  icono,
  etiqueta,
  children,
}: {
  icono: NombreIcono;
  etiqueta: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 gap-2.5">
      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-control bg-superficie-alt text-texto">
        <Icono nombre={icono} />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <dt className="text-xs font-semibold text-texto-suave">{etiqueta}</dt>
        <dd className="font-semibold text-texto [overflow-wrap:anywhere]">
          {children}
        </dd>
      </div>
    </div>
  );
}

function Seccion({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3 rounded-control bg-fondo/60 p-4">
      <h3 className="text-sm font-extrabold text-texto">{titulo}</h3>
      <dl className="grid gap-4 text-sm sm:grid-cols-2">{children}</dl>
    </section>
  );
}

// Tarjeta de una carrera pendiente: fecha destacada, datos en secciones ordenadas y decisiones claras.
export function TarjetaPendiente({ carrera }: { carrera: Carrera }) {
  const [, mes, dia] = carrera.fecha.split("-");
  const nombreMes = MESES[Number(mes) - 1] ?? "";
  const diaSemana = fechaLarga(carrera.fecha).split(" ")[0].replace(",", "");
  const enlace = enlaceSeguro(carrera.link);

  return (
    <article className="grid grid-cols-[88px_minmax(0,1fr)] overflow-hidden rounded-bloque border-2 border-texto bg-superficie shadow-suave">
      <aside className="flex flex-col items-center justify-center gap-1 bg-tinta px-2 py-5 text-tinta-texto">
        <span className="text-xs font-bold text-tinta-texto/80">
          {diaSemana.slice(0, 3)}
        </span>
        <span className="font-display text-5xl leading-none font-extrabold text-acento">
          {dia}
        </span>
        <span className="text-sm font-semibold">{nombreMes}</span>
      </aside>

      <div className="flex min-w-0 flex-col gap-4 border-l-2 border-dashed border-borde p-5">
        <header className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-acento px-2.5 py-0.5 text-xs font-bold text-acento-texto">
              Pendiente
            </span>
          </div>
          <h2 className="font-display text-2xl leading-tight font-extrabold text-texto [overflow-wrap:anywhere]">
            {carrera.nombre}
          </h2>
          {carrera.edicion ? (
            <p className="text-sm text-texto-suave">
              Edición {carrera.edicion}
            </p>
          ) : null}
        </header>

        <Seccion titulo="Cuándo y dónde">
          <Dato icono="calendario" etiqueta="Fecha">
            {fechaLarga(carrera.fecha)}
          </Dato>
          <Dato icono="reloj" etiqueta="Hora">
            {textoHora(carrera.hora)}
          </Dato>
          <div className="sm:col-span-2">
            <Dato icono="pin" etiqueta="Lugar">
              {carrera.lugar}
            </Dato>
          </div>
        </Seccion>

        <Seccion titulo="Datos de la carrera">
          <Dato icono="ruta" etiqueta="Distancia">
            {carrera.distancia}
          </Dato>
          <Dato icono="moneda" etiqueta="Costo">
            {textoCosto(carrera)}
          </Dato>
          <Dato icono="globo" etiqueta="Fuente">
            {carrera.fuente}
          </Dato>
          <Dato icono="etiqueta" etiqueta="Origen">
            {ORIGEN[carrera.origen]}
          </Dato>
        </Seccion>

        <section className="flex flex-col gap-3 rounded-control bg-fondo/60 p-4">
          <h3 className="text-sm font-extrabold text-texto">Inscripción</h3>
          {enlace ? (
            <a
              href={enlace}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-control border-2 border-texto px-4 text-sm font-bold text-texto transition-colors hover:bg-primario focus-visible:outline-2 focus-visible:outline-foco"
            >
              <Icono nombre="enlace" />
              Abrir página de inscripción
            </a>
          ) : (
            <p className="text-sm text-texto-suave">
              Sin enlace de inscripción válido.
            </p>
          )}
        </section>

        <footer className="flex flex-wrap items-center gap-2 border-t border-dashed border-borde pt-4">
          <form action={aprobarCarrera} className="flex-1 sm:flex-none">
            <input type="hidden" name="id" value={carrera.id} />
            <BotonEnvio variante="primario" pendienteTexto="Aprobando...">
              <Icono nombre="check" />
              Aprobar
            </BotonEnvio>
          </form>
          <form action={rechazarCarrera}>
            <input type="hidden" name="id" value={carrera.id} />
            <BotonEnvio variante="peligro" pendienteTexto="Rechazando...">
              <Icono nombre="cerrar" />
              Rechazar
            </BotonEnvio>
          </form>
          <Link
            href={`/pendientes/${carrera.id}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-control border border-borde bg-superficie px-4 text-sm font-semibold text-texto transition-colors hover:bg-acento hover:text-acento-texto focus-visible:outline-2 focus-visible:outline-foco"
          >
            <Icono nombre="ojo" />
            Ver detalles
          </Link>
          <Link
            href={`/pendientes/${carrera.id}/editar`}
            className="inline-flex min-h-11 items-center gap-2 rounded-control px-3 text-sm font-semibold text-texto underline decoration-primario decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-foco"
          >
            <Icono nombre="lapiz" />
            Editar
          </Link>
        </footer>
      </div>
    </article>
  );
}
