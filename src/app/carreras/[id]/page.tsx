import Link from "next/link";
import { notFound } from "next/navigation";
import { AsistenciaPersonas } from "@/components/carreras/AsistenciaPersonas";
import { Icono } from "@/components/icons/Icono";
import { Cabecera } from "@/components/layout/Cabecera";
import { Etiqueta } from "@/components/ui/Etiqueta";
import { VotosBotones } from "@/components/votos/VotosBotones";
import {
  enlaceSeguro,
  fechaLarga,
  textoCosto,
  textoHora,
} from "@/domain/carreras";
import { carreraAprobadaPorId } from "@/server/carreras";
import { listarPersonas } from "@/server/personas";
import { exigirSesion } from "@/server/proteccion";
import { votosDeCarreras } from "@/server/votos";

type Parametros = Promise<{ id: string }>;

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-control bg-superficie-alt p-3">
      <dt className="text-xs font-semibold uppercase tracking-wide text-texto-suave">
        {etiqueta}
      </dt>
      <dd className="font-medium text-texto [overflow-wrap:anywhere]">
        {valor}
      </dd>
    </div>
  );
}

export default async function PaginaCarrera({
  params,
}: {
  params: Parametros;
}) {
  const persona = await exigirSesion();
  const { id } = await params;

  const carrera = await carreraAprobadaPorId(id);
  if (carrera === null) notFound();

  const [personas, votos] = await Promise.all([
    listarPersonas(),
    votosDeCarreras([carrera.id]),
  ]);
  const enlace = enlaceSeguro(carrera.link);

  return (
    <>
      <Cabecera />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
        <Link
          href="/"
          className="inline-flex min-h-11 w-fit items-center gap-1 rounded-control px-2 text-sm font-semibold text-texto underline decoration-primario decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-foco"
        >
          <Icono nombre="flecha-izquierda" />
          Volver al calendario
        </Link>

        <article className="flex flex-col gap-5 rounded-bloque border border-borde bg-superficie p-5 shadow-sm">
          <header className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              <Etiqueta tono="primario">{carrera.distancia}</Etiqueta>
              {carrera.edicion ? <Etiqueta>{carrera.edicion}</Etiqueta> : null}
            </div>
            <h1 className="text-xl font-bold leading-snug text-texto [overflow-wrap:anywhere]">
              {carrera.nombre}
            </h1>
          </header>

          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Dato etiqueta="Fecha" valor={fechaLarga(carrera.fecha)} />
            <Dato etiqueta="Hora" valor={textoHora(carrera.hora)} />
            <Dato etiqueta="Lugar" valor={carrera.lugar} />
            <Dato etiqueta="Costo" valor={textoCosto(carrera)} />
            <Dato etiqueta="Fuente" valor={carrera.fuente} />
          </dl>

          {carrera.notas ? (
            <section
              aria-labelledby="titulo-notas"
              className="flex flex-col gap-1"
            >
              <h2 id="titulo-notas" className="text-sm font-bold text-texto">
                Notas
              </h2>
              <p className="text-sm text-texto-suave [overflow-wrap:anywhere]">
                {carrera.notas}
              </p>
            </section>
          ) : null}

          {enlace ? (
            <a
              href={enlace}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-control bg-primario px-4 text-sm font-semibold text-texto underline decoration-primario decoration-2 underline-offset-4-texto focus-visible:outline-2 focus-visible:outline-foco"
            >
              <Icono nombre="enlace" />
              Ir a la inscripción
            </a>
          ) : (
            <p className="text-sm text-texto-suave">
              Esta carrera no tiene link de inscripción.
            </p>
          )}

          <section
            aria-labelledby="titulo-tu-voto"
            className="flex flex-col gap-2"
          >
            <h2 id="titulo-tu-voto" className="text-sm font-bold text-texto">
              Tu asistencia
            </h2>
            <VotosBotones
              carreraId={carrera.id}
              miVoto={votos[carrera.id]?.[persona.usuario] ?? null}
            />
          </section>

          <section
            aria-labelledby="titulo-asistencia"
            className="flex flex-col gap-2"
          >
            <h2 id="titulo-asistencia" className="text-sm font-bold text-texto">
              Quién va
            </h2>
            <AsistenciaPersonas
              personas={personas}
              votos={votos[carrera.id] ?? {}}
            />
          </section>
        </article>
      </main>
    </>
  );
}
