import Link from "next/link";
import { notFound } from "next/navigation";
import { TarjetaCarrera } from "@/components/carreras/TarjetaCarrera";
import { Cabecera } from "@/components/layout/Cabecera";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { Icono } from "@/components/icons/Icono";
import { CIUDADES } from "@/domain/novedades";
import { carrerasDeCiudad } from "@/server/carreras";
import { listarPersonas } from "@/server/personas";
import { exigirSesion } from "@/server/proteccion";
import { votosDeCarreras } from "@/server/votos";

type Parametros = Promise<{ ciudad: string }>;

// Todas las carreras aprobadas de una ciudad, de hoy en adelante. Solo ciudades de la lista fija.
export default async function PaginaCiudad({ params }: { params: Parametros }) {
  const persona = await exigirSesion();
  const { ciudad: crudo } = await params;
  const ciudad = decodeURIComponent(crudo);
  if (!(CIUDADES as readonly string[]).includes(ciudad)) notFound();

  const hoyIso = new Date().toISOString().slice(0, 10);
  const [carreras, personas] = await Promise.all([
    carrerasDeCiudad(ciudad, hoyIso),
    listarPersonas(),
  ]);
  const votos = await votosDeCarreras(carreras.map((c) => c.id));

  return (
    <>
      <Cabecera />
      <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
        <Link
          href="/"
          className="inline-flex min-h-11 w-fit items-center gap-1 rounded-control px-2 text-sm font-semibold text-texto underline decoration-acento decoration-2 underline-offset-4"
        >
          <Icono nombre="flecha-izquierda" />
          Volver al calendario
        </Link>
        <header className="flex flex-col gap-2 border-b-2 border-texto pb-4">
          <p className="text-sm font-semibold text-texto-suave">
            Carreras de {persona.nombre}
          </p>
          <h1 className="font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-texto sm:text-6xl">
            {ciudad}
          </h1>
          <p className="text-sm text-texto-suave">
            {carreras.length}{" "}
            {carreras.length === 1 ? "carrera aprobada" : "carreras aprobadas"}{" "}
            desde hoy.
          </p>
        </header>
        {carreras.length === 0 ? (
          <EstadoVacio titulo={`Todavía no hay carreras en ${ciudad}.`}>
            Cuando el grupo apruebe una, aparece aquí.
          </EstadoVacio>
        ) : (
          <div className="grid gap-4">
            {carreras.map((carrera) => (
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
      </main>
    </>
  );
}
