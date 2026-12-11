import Link from "next/link";
import { Boton } from "@/components/ui/Boton";
import { Calendario } from "@/components/calendario/Calendario";
import { TarjetaCarrera } from "@/components/carreras/TarjetaCarrera";
import { Cabecera } from "@/components/layout/Cabecera";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Icono } from "@/components/icons/Icono";
import { esFechaValida, mesDesdeTexto, textoMes } from "@/domain/calendario";
import { cerrarSesion } from "@/server/acceso";
import { carrerasAprobadas, novedadesDesde } from "@/server/carreras";
import { PanelNovedades } from "@/components/novedades/PanelNovedades";
import { DIAS_NOVEDADES } from "@/domain/novedades";
import { listarPersonas } from "@/server/personas";
import { exigirSesion } from "@/server/proteccion";
import { votosDeCarreras } from "@/server/votos";

type Parametros = Promise<{ mes?: string; dia?: string }>;

export default async function PaginaInicio({
  searchParams,
}: {
  searchParams: Parametros;
}) {
  const persona = await exigirSesion();
  const { mes: mesParam, dia: diaParam } = await searchParams;

  const hoy = new Date();
  const hoyIso = hoy.toISOString().slice(0, 10);
  const mes = mesDesdeTexto(mesParam, hoy);
  const prefijo = textoMes(mes);
  const diaSeleccionado =
    esFechaValida(diaParam) && diaParam.startsWith(prefijo) ? diaParam : null;
  const ultimoDia = new Date(Date.UTC(mes.anio, mes.mes, 0)).getUTCDate();

  const desdeNovedades = new Date(
    hoy.getTime() - DIAS_NOVEDADES * 86_400_000,
  ).toISOString();
  const [carreras, personas, novedades] = await Promise.all([
    carrerasAprobadas(
      `${prefijo}-01`,
      `${prefijo}-${String(ultimoDia).padStart(2, "0")}`,
    ),
    listarPersonas(),
    novedadesDesde(desdeNovedades),
  ]);

  const conteoPorDia: Record<string, number> = {};
  for (const carrera of carreras) {
    conteoPorDia[carrera.fecha] = (conteoPorDia[carrera.fecha] ?? 0) + 1;
  }

  const visibles = diaSeleccionado
    ? carreras.filter((c) => c.fecha === diaSeleccionado)
    : carreras;
  const votos = await votosDeCarreras(visibles.map((c) => c.id));

  return (
    <>
      <Cabecera
        acciones={
          <>
            <PanelNovedades novedades={novedades} />
            <form action={cerrarSesion}>
              <Boton
                type="submit"
                variante="secundario"
                aria-label={`Cerrar sesión de ${persona.nombre}`}
              >
                <Icono nombre="salir" />
                <span className="max-sm:sr-only">Salir</span>
              </Boton>
            </form>
          </>
        }
      />
      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-texto-suave">
            Hola, {persona.nombre}. Estas son las carreras aprobadas por el
            grupo.
          </p>
          <nav aria-label="Acciones" className="flex gap-2">
            <Link
              href="/nueva"
              className="inline-flex min-h-11 items-center gap-1 rounded-control border border-borde bg-superficie px-3 text-sm font-semibold text-texto focus-visible:outline-2 focus-visible:outline-foco"
            >
              <Icono nombre="mas" />
              Cargar carrera
            </Link>
            <Link
              href="/pendientes"
              className="inline-flex min-h-11 items-center gap-1 rounded-control border border-borde bg-superficie px-3 text-sm font-semibold text-texto focus-visible:outline-2 focus-visible:outline-foco"
            >
              <Icono nombre="bandeja" />
              Pendientes
            </Link>
          </nav>
        </div>

        <Calendario
          mes={mes}
          conteoPorDia={conteoPorDia}
          diaSeleccionado={diaSeleccionado}
          hoy={hoyIso}
        />

        <section aria-labelledby="titulo-lista" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="titulo-lista" className="text-lg font-bold text-texto">
              {diaSeleccionado ? "Carreras del día" : "Carreras del mes"}
            </h2>
            {diaSeleccionado ? (
              <a
                href={`/?mes=${prefijo}`}
                className="inline-flex min-h-11 items-center rounded-control px-3 text-sm font-semibold text-texto underline decoration-primario decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-foco"
              >
                Ver todo el mes
              </a>
            ) : null}
          </div>

          {visibles.length === 0 ? (
            <EstadoVacio titulo="No hay carreras aprobadas para mostrar.">
              Las carreras aparecen aquí cuando el grupo las aprueba.
            </EstadoVacio>
          ) : (
            <div className="grid gap-4">
              {visibles.map((carrera) => (
                <TarjetaCarrera
                  key={carrera.id}
                  carrera={carrera}
                  personas={personas}
                  votos={votos[carrera.id] ?? {}}
                  miVoto={votos[carrera.id]?.[persona.usuario] ?? null}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
