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

const ID_MENU = "menu-principal";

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

// Encabezado de las pantallas protegidas. En escritorio: marca, navegación centrada y
// herramientas. En celular: marca, novedades y un menú desplegable a la derecha.
// El menú usa una casilla oculta, así funciona sin JavaScript.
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
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="max-md:order-1 font-display text-xl leading-none font-extrabold tracking-tight text-tinta-texto md:justify-self-start"
        >
          Grupo Running
        </Link>

        <input id={ID_MENU} type="checkbox" className="peer sr-only" />

        <nav
          aria-label="Principal"
          className="hidden flex-col gap-1 peer-checked:flex max-md:absolute max-md:inset-x-0 max-md:top-full max-md:z-40 max-md:border-b-2 max-md:border-borde-fuerte max-md:bg-tinta max-md:p-3 md:flex md:flex-row md:items-center md:justify-self-center"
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
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control bg-acento px-4 text-sm font-bold text-acento-texto transition-colors hover:bg-primario focus-visible:outline-2 focus-visible:outline-foco"
          >
            <Icono nombre="mas" />
            Cargar carrera
          </Link>
          <div className="mt-2 flex items-center gap-2 border-t border-tinta-texto/20 pt-3 md:hidden">
            <BotonTema temaInicial={tema} />
            <form action={cerrarSesion}>
              <button
                type="submit"
                className="inline-flex min-h-11 items-center gap-2 rounded-control px-3 text-sm font-semibold text-tinta-texto hover:bg-tinta-texto/10 focus-visible:outline-2 focus-visible:outline-foco"
              >
                <Icono nombre="salir" />
                Cerrar sesión
              </button>
            </form>
          </div>
        </nav>

        <div className="max-md:order-2 flex items-center gap-1 md:justify-self-end">
          <span className="hidden md:contents">
            <BotonTema temaInicial={tema} />
          </span>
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
          <form action={cerrarSesion} className="hidden md:block">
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

        <label
          htmlFor={ID_MENU}
          aria-label="Abrir menú"
          className="max-md:order-3 grid size-11 shrink-0 cursor-pointer place-items-center rounded-control transition-colors peer-checked:bg-tinta-texto/10 hover:bg-tinta-texto/10 peer-focus-visible:outline-2 peer-focus-visible:outline-foco md:hidden"
        >
          <Icono nombre="menu" />
        </label>
      </div>
    </header>
  );
}
