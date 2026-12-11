import { Calendario } from "@/components/calendario/Calendario";
import {
  FiltroCosto,
  type OpcionCosto,
} from "@/components/calendario/FiltroCosto";
import { TarjetaCarrera } from "@/components/carreras/TarjetaCarrera";
import { Cabecera } from "@/components/layout/Cabecera";
import { Icono } from "@/components/icons/Icono";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { esFechaValida, mesDesdeTexto, textoMes } from "@/domain/calendario";
import { DIAS_NOVEDADES } from "@/domain/novedades";
import { carrerasAprobadas } from "@/server/carreras";
import { contarPendientes } from "@/server/carreras-gestion";
import { cargarNovedades } from "@/server/novedades";
import { listarPersonas } from "@/server/personas";
import { exigirSesion } from "@/server/proteccion";
import { votosDelRango } from "@/server/votos";

type Parametros = Promise<{ mes?: string; dia?: string; costo?: string }>;

export default async function PaginaInicio({
  searchParams,
}: {
  searchParams: Parametros;
}) {
  const persona = await exigirSesion();
  const {
    mes: mesParam,
    dia: diaParam,
    costo: costoParam,
  } = await searchParams;
  const costo: OpcionCosto =
    costoParam === "gratis" ||
    costoParam === "paga" ||
    costoParam === "por_confirmar"
      ? costoParam
      : "todas";

  const hoy = new Date();
  const hoyIso = hoy.toISOString().slice(0, 10);
  const mes = mesDesdeTexto(mesParam, hoy);
  const prefijo = textoMes(mes);
  const diaSeleccionado =
    esFechaValida(diaParam) && diaParam.startsWith(prefijo) ? diaParam : null;
  const ultimoDia = new Date(Date.UTC(mes.anio, mes.mes, 0)).getUTCDate();
  const desdeMes = `${prefijo}-01`;
  const hastaMes = `${prefijo}-${String(ultimoDia).padStart(2, "0")}`;
  const desdeNovedades = new Date(
    hoy.getTime() - DIAS_NOVEDADES * 86_400_000,
  ).toISOString();

  // Todas las consultas van a la vez: la página espera solo a la más lenta.
  const [carreras, votos, personas, datosNovedades, pendientes] =
    await Promise.all([
      carrerasAprobadas(desdeMes, hastaMes),
      votosDelRango(desdeMes, hastaMes),
      listarPersonas(),
      cargarNovedades(hoyIso, desdeNovedades),
      contarPendientes(),
    ]);

  const conteoPorDia: Record<string, number> = {};
  for (const carrera of carreras) {
    conteoPorDia[carrera.fecha] = (conteoPorDia[carrera.fecha] ?? 0) + 1;
  }

  const delDia = diaSeleccionado
    ? carreras.filter((c) => c.fecha === diaSeleccionado)
    : carreras;
  const conteosCosto: Record<OpcionCosto, number> = {
    todas: carreras.length,
    gratis: carreras.filter((c) => c.costo_tipo === "gratis").length,
    paga: carreras.filter((c) => c.costo_tipo === "paga").length,
    por_confirmar: carreras.filter((c) => c.costo_tipo === "por_confirmar")
      .length,
  };
  const visibles =
    costo === "todas" ? delDia : delDia.filter((c) => c.costo_tipo === costo);
  const sinTuVoto = carreras.filter((c) => !votos[c.id]?.[persona.usuario]);

  return (
    <>
      <Cabecera pendientes={pendientes} novedades={datosNovedades} />
      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6">
        <section className="flex flex-col gap-2 border-b-2 border-texto pb-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-texto-suave">
            <Icono nombre="usuarios" />
            Hola, {persona.nombre}
          </p>
          <h1 className="font-display text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
            Carreras del grupo
          </h1>
          <p className="text-sm text-texto-suave">
            Carreras aprobadas por el grupo, con tu asistencia.
          </p>
        </section>

        <dl className="grid grid-cols-3 divide-x divide-borde-fuerte overflow-hidden border-y border-borde-fuerte bg-superficie text-texto">
          <div className="flex flex-col gap-1 p-4 sm:p-5">
            <dt className="flex items-center gap-1.5 text-xs font-bold text-texto-suave">
              <Icono nombre="calendario" />
              Este mes
            </dt>
            <dd className="text-2xl font-extrabold sm:text-3xl">
              {carreras.length}
            </dd>
          </div>
          <div className="flex flex-col gap-1 p-4 sm:p-5">
            <dt className="flex items-center gap-1.5 text-xs font-bold text-texto-suave">
              <Icono nombre="lapiz" />
              Sin tu voto
            </dt>
            <dd className="inline-block w-fit border-b-4 border-primario text-2xl font-extrabold sm:text-3xl">
              {sinTuVoto.length}
            </dd>
          </div>
          <div className="flex flex-col gap-1 p-4 sm:p-5">
            <dt className="flex items-center gap-1.5 text-xs font-bold text-texto-suave">
              <Icono nombre="campana" />
              Novedades
            </dt>
            <dd className="text-2xl font-extrabold sm:text-3xl">
              {datosNovedades.novedades.length}
            </dd>
          </div>
        </dl>

        <Calendario
          mes={mes}
          conteoPorDia={conteoPorDia}
          diaSeleccionado={diaSeleccionado}
          hoy={hoyIso}
        />

        <section aria-labelledby="titulo-lista" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="titulo-lista"
              className="flex items-center gap-2 text-lg font-extrabold text-texto"
            >
              <Icono nombre="lista" />
              {diaSeleccionado ? "Carreras del día" : "Carreras del mes"}
            </h2>
            {diaSeleccionado ? (
              <a
                href={`/?mes=${prefijo}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-control px-3 text-sm font-semibold text-texto underline decoration-acento decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-foco"
              >
                <Icono nombre="flecha-izquierda" />
                Ver todo el mes
              </a>
            ) : null}
          </div>

          <FiltroCosto
            actual={costo}
            conteos={conteosCosto}
            mes={prefijo}
            dia={diaSeleccionado}
          />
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
