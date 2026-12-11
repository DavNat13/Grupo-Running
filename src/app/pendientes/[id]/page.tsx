import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Cabecera } from "@/components/layout/Cabecera";
import { Icono } from "@/components/icons/Icono";
import type { NombreIcono } from "@/components/icons/trazos";
import { BotonEnvio } from "@/components/ui/BotonEnvio";
import { Etiqueta } from "@/components/ui/Etiqueta";
import {
  enlaceSeguro,
  fechaLarga,
  textoCosto,
  textoHora,
  type OrigenCarrera,
} from "@/domain/carreras";
import { aprobarCarrera, rechazarCarrera } from "@/server/carreras-acciones";
import { carreraPendientePorId } from "@/server/carreras-gestion";
import { exigirSesion } from "@/server/proteccion";

type Parametros = Promise<{ id: string }>;

const ORIGEN: Record<OrigenCarrera, string> = {
  bot: "Encontrada por el bot",
  manual: "Cargada a mano",
  texto: "Desde un texto pegado",
};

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
    <div className="flex min-w-0 gap-3 rounded-bloque border border-borde bg-superficie p-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-control bg-superficie-alt text-texto">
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

// Ficha completa de una carrera pendiente: todos sus datos, enlace y notas, sin entrar a editar.
export default async function PaginaDetallePendiente({
  params,
}: {
  params: Parametros;
}) {
  await exigirSesion();
  const { id } = await params;

  const carrera = await carreraPendientePorId(id);
  if (carrera === null) notFound();

  const enlace = enlaceSeguro(carrera.link);

  return (
    <>
      <Cabecera />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
        <Link
          href="/pendientes"
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-control px-3 text-sm font-semibold text-texto underline decoration-acento decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-foco"
        >
          <Icono nombre="flecha-izquierda" />
          Volver a pendientes
        </Link>

        <header className="flex flex-col gap-3 border-b-2 border-texto pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-acento px-2.5 py-0.5 text-xs font-bold text-acento-texto">
              Pendiente
            </span>
            <Etiqueta tono="neutro">{ORIGEN[carrera.origen]}</Etiqueta>
          </div>
          <h1 className="font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-texto [overflow-wrap:anywhere] sm:text-5xl">
            {carrera.nombre}
          </h1>
          {carrera.edicion ? (
            <p className="text-sm text-texto-suave">
              Edición {carrera.edicion}
            </p>
          ) : null}
        </header>

        <dl className="grid gap-4 sm:grid-cols-2">
          <Dato icono="calendario" etiqueta="Fecha">
            {fechaLarga(carrera.fecha)}
          </Dato>
          <Dato icono="reloj" etiqueta="Hora">
            {textoHora(carrera.hora)}
          </Dato>
          <Dato icono="pin" etiqueta="Lugar">
            {carrera.lugar}
          </Dato>
          <Dato icono="ruta" etiqueta="Distancia">
            {carrera.distancia}
          </Dato>
          <Dato icono="moneda" etiqueta="Costo">
            {textoCosto(carrera)}
          </Dato>
          <Dato icono="globo" etiqueta="Fuente">
            {carrera.fuente}
          </Dato>
        </dl>

        <section
          aria-labelledby="titulo-inscripcion"
          className="flex flex-col gap-3 rounded-bloque border-2 border-texto bg-superficie p-5"
        >
          <h2
            id="titulo-inscripcion"
            className="flex items-center gap-2 text-base font-extrabold text-texto"
          >
            <Icono nombre="enlace" />
            Inscripción
          </h2>
          {enlace ? (
            <>
              <a
                href={enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-fit items-center gap-2 rounded-control border-2 border-texto bg-acento px-4 text-sm font-bold text-acento-texto focus-visible:outline-2 focus-visible:outline-foco"
              >
                Abrir página de inscripción
              </a>
              <p className="text-xs break-all text-texto-suave">{enlace}</p>
            </>
          ) : (
            <p className="text-sm text-texto-suave">
              Esta carrera no tiene un enlace de inscripción válido.
            </p>
          )}
        </section>

        <section
          aria-labelledby="titulo-notas"
          className="flex flex-col gap-2 rounded-bloque border border-borde bg-superficie p-5"
        >
          <h2
            id="titulo-notas"
            className="flex items-center gap-2 text-base font-extrabold text-texto"
          >
            <Icono nombre="lista" />
            Notas
          </h2>
          <p className="text-sm whitespace-pre-line text-texto">
            {carrera.notas ?? "Sin notas."}
          </p>
        </section>

        <footer className="flex flex-wrap items-center gap-2 border-t border-dashed border-borde pt-5">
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
            href={`/pendientes/${carrera.id}/editar`}
            className="inline-flex min-h-11 items-center gap-2 rounded-control px-3 text-sm font-semibold text-texto underline decoration-primario decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-foco"
          >
            <Icono nombre="lapiz" />
            Editar
          </Link>
        </footer>
      </main>
    </>
  );
}
