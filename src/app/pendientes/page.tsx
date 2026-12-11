import Link from "next/link";
import { FiltrosPendientes } from "@/components/carreras/FiltrosPendientes";
import { PanelBot } from "@/components/carreras/PanelBot";
import { TarjetaPendiente } from "@/components/carreras/TarjetaPendiente";
import { Cabecera } from "@/components/layout/Cabecera";
import { Icono } from "@/components/icons/Icono";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import {
  aplicarFiltros,
  filtrosDesde,
  opcionesDe,
} from "@/domain/pendientes-filtros";
import { listarPendientes } from "@/server/carreras-gestion";
import { exigirSesion } from "@/server/proteccion";

type Parametros = Promise<Record<string, string | string[] | undefined>>;

// Mensajes que llegan por la URL tras aprobar, rechazar o fallar. Solo se aceptan estas claves.
const AVISOS = {
  aprobada: {
    tono: "exito",
    texto: "Carrera aprobada. Ya aparece en el calendario.",
  },
  rechazada: {
    tono: "exito",
    texto: "Carrera rechazada. Ya no aparece en pendientes.",
  },
  error: {
    tono: "error",
    texto:
      "No se pudo registrar la decisión. Revisa la lista: quizás alguien ya la resolvió.",
  },
} as const;

type ClaveAviso = keyof typeof AVISOS;

function primerValor(valor: string | string[] | undefined): string | undefined {
  return Array.isArray(valor) ? valor[0] : valor;
}

function esClaveAviso(valor: string | undefined): valor is ClaveAviso {
  return valor !== undefined && Object.hasOwn(AVISOS, valor);
}

export default async function PaginaPendientes({
  searchParams,
}: {
  searchParams: Parametros;
}) {
  await exigirSesion();
  const params = await searchParams;
  const aviso = primerValor(params["aviso"]);
  const avisoBot = primerValor(params["bot"]);
  const mensaje = esClaveAviso(aviso) ? AVISOS[aviso] : null;

  const pendientes = await listarPendientes();
  const filtros = filtrosDesde(params);
  const visibles = aplicarFiltros(pendientes, filtros);
  const { fuentes, meses } = opcionesDe(pendientes);
  const cantidad = pendientes.length;

  return (
    <>
      <Cabecera pendientes={cantidad} />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
        <Link
          href="/"
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-control px-3 text-sm font-semibold text-texto underline decoration-acento decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-foco"
        >
          <Icono nombre="flecha-izquierda" />
          Volver al calendario
        </Link>

        <header className="flex flex-col gap-2 border-b-2 border-texto pb-5">
          <h1 className="font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-texto sm:text-5xl">
            Pendientes
          </h1>
          <p className="text-sm text-texto-suave">
            {cantidad === 1
              ? "1 carrera espera la decisión del grupo."
              : `${cantidad} carreras esperan la decisión del grupo.`}{" "}
            Solo aparecen en el calendario después de aprobarlas.
          </p>
        </header>

        <PanelBot aviso={avisoBot} />

        {mensaje ? (
          <p
            role={mensaje.tono === "error" ? "alert" : "status"}
            className={`rounded-control border-2 px-4 py-3 text-sm font-semibold ${
              mensaje.tono === "error"
                ? "border-peligro bg-superficie text-peligro"
                : "border-primario bg-superficie text-texto"
            }`}
          >
            {mensaje.texto}
          </p>
        ) : null}

        {cantidad > 0 ? (
          <FiltrosPendientes
            filtros={filtros}
            fuentes={fuentes}
            meses={meses}
            visibles={visibles.length}
            total={cantidad}
          />
        ) : null}

        {cantidad === 0 ? (
          <EstadoVacio titulo="No hay carreras pendientes.">
            Cuando el bot o alguien del grupo cargue una carrera, aparece aquí.
          </EstadoVacio>
        ) : visibles.length === 0 ? (
          <EstadoVacio titulo="Ninguna carrera coincide con los filtros.">
            <Link
              href="/pendientes"
              className="font-semibold text-texto underline decoration-acento decoration-2 underline-offset-4"
            >
              Limpiar filtros
            </Link>
          </EstadoVacio>
        ) : (
          <div className="grid gap-5">
            {visibles.map((carrera) => (
              <TarjetaPendiente key={carrera.id} carrera={carrera} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
