import Link from "next/link";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { Icono } from "@/components/icons/Icono";
import { BotonTema } from "@/components/layout/BotonTema";
import { EnlacePendientes } from "@/components/layout/EnlacePendientes";
import { MarcaGrupo } from "@/components/layout/Marca";
import { PanelNovedades } from "@/components/novedades/PanelNovedades";
import { Boton } from "@/components/ui/Boton";
import { DIAS_NOVEDADES } from "@/domain/novedades";
import { NOMBRE_COOKIE_TEMA, temaDesde } from "@/domain/tema";
import { cerrarSesion } from "@/server/acceso";
import { contarPendientes } from "@/server/carreras-gestion";
import { cargarNovedades, type DatosNovedades } from "@/server/novedades";

const CLASE_ENLACE =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control border-2 border-tinta-texto/40 px-4 text-sm font-semibold text-tinta-texto transition-colors hover:bg-tinta-texto/10 focus-visible:outline-2 focus-visible:outline-foco";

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
      className="grid size-11 place-items-center rounded-control border-2 border-tinta-texto/40 text-tinta-texto opacity-60"
    >
      <Icono nombre="campana" />
    </span>
  );
}

// Encabezado común de las pantallas protegidas. Siempre visible: marca, navegación,
// pendientes con contador, novedades, tema y salir.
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
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 pt-3 pb-2">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 text-tinta-texto"
        >
          <MarcaGrupo />
          <span className="font-display truncate text-lg leading-none font-extrabold tracking-tight">
            Grupo Running
          </span>
        </Link>
        <div className="ml-auto flex items-center gap-2">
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
            <Boton
              type="submit"
              variante="secundario"
              aria-label="Cerrar sesión"
            >
              <Icono nombre="salir" />
              <span className="max-sm:sr-only">Salir</span>
            </Boton>
          </form>
        </div>
      </div>
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto px-4 pb-3"
      >
        <Link href="/" className={CLASE_ENLACE}>
          <Icono nombre="calendario" />
          Calendario
        </Link>
        <Link
          href="/nueva"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control border-2 border-acento bg-acento px-4 text-sm font-bold text-acento-texto transition-colors hover:bg-primario focus-visible:outline-2 focus-visible:outline-foco"
        >
          <Icono nombre="mas" />
          Cargar carrera
        </Link>
        {pendientes !== undefined ? (
          <EnlacePendientes total={pendientes} />
        ) : (
          <Suspense fallback={<EnlacePendientes />}>
            <ContadorPendientes />
          </Suspense>
        )}
      </nav>
    </header>
  );
}
