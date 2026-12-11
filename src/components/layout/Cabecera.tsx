import Link from "next/link";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { Icono } from "@/components/icons/Icono";
import { BotonTema } from "@/components/layout/BotonTema";
import { EnlacePendientes } from "@/components/layout/EnlacePendientes";
import { PanelNovedades } from "@/components/novedades/PanelNovedades";
import { DIAS_NOVEDADES } from "@/domain/novedades";
import { NOMBRE_COOKIE_TEMA, temaDesde } from "@/domain/tema";
import { cerrarSesion } from "@/server/acceso";
import { contarPendientes } from "@/server/carreras-gestion";
import { cargarNovedades, type DatosNovedades } from "@/server/novedades";

const CLASE_ENLACE =
  "inline-flex min-h-11 shrink-0 items-center rounded-control px-3 text-sm font-semibold text-tinta-texto transition-colors hover:bg-tinta-texto/10 focus-visible:outline-2 focus-visible:outline-foco";

// Cada dato lento se carga dentro de un límite de suspense: la cabecera aparece al instante.
async function ContadorPendientes() {
  return <EnlacePendientes total={await contarPendientes()} />;
}

async function NovedadesCargadas() {
  const hoy = new Date();
  const desde = new Date(hoy.getTime() - DIAS_NOVEDADES * 86_400_000);
  const datos = await cargarNovedades(
    hoy.toISOString().slice(0, 10),
    desde.toISOString(),
  );
  return (
    <PanelNovedades
      novedades={datos.novedades}
      conteoCiudades={datos.conteoCiudades}
    />
  );
}

function CampanaCargando() {
  return (
    <span
      aria-hidden="true"
      className="grid size-11 place-items-center rounded-control text-tinta-texto opacity-60"
    >
      <Icono nombre="campana" />
    </span>
  );
}

// Encabezado de las pantallas protegidas. Una sola fila: nombre, navegación y
// herramientas. Las herramientas son íconos para no saturar la barra.
export async function Cabecera({
  pendientes,
  novedades,
}: {
  pendientes?: number;
  novedades?: DatosNovedades;
}) {
  const tema = temaDesde((await cookies()).get(NOMBRE_COOKIE_TEMA)?.value);

  return (
    <header className="sticky top-0 z-30 border-b-2 border-borde-fuerte bg-tinta text-tinta-texto">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2">
        <Link
          href="/"
          className="font-display text-xl leading-none font-extrabold tracking-tight text-tinta-texto"
        >
          Grupo Running
        </Link>

        <nav
          aria-label="Principal"
          className="flex min-w-0 items-center gap-1 overflow-x-auto max-md:order-3 max-md:w-full"
        >
          <Link href="/" className={CLASE_ENLACE}>
            Calendario
          </Link>
          {pendientes !== undefined ? (
            <EnlacePendientes total={pendientes} />
          ) : (
            <Suspense fallback={<EnlacePendientes />}>
              <ContadorPendientes />
            </Suspense>
          )}
          <Link
            href="/nueva"
            className="ml-1 inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control bg-acento px-4 text-sm font-bold text-acento-texto transition-colors hover:bg-primario focus-visible:outline-2 focus-visible:outline-foco"
          >
            <Icono nombre="mas" />
            Cargar carrera
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <BotonTema temaInicial={tema} />
          {novedades ? (
            <PanelNovedades
              novedades={novedades.novedades}
              conteoCiudades={novedades.conteoCiudades}
            />
          ) : (
            <Suspense fallback={<CampanaCargando />}>
              <NovedadesCargadas />
            </Suspense>
          )}
          <form action={cerrarSesion}>
            <button
              type="submit"
              aria-label="Cerrar sesión"
              title="Cerrar sesión"
              className="grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-control text-tinta-texto transition-colors hover:bg-tinta-texto/10 focus-visible:outline-2 focus-visible:outline-foco"
            >
              <Icono nombre="salir" />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
