import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Icono } from "@/components/icons/Icono";
import { BotonTema } from "@/components/layout/BotonTema";
import { MarcaGrupo } from "@/components/layout/Marca";
import { NOMBRE_COOKIE_TEMA, temaDesde } from "@/domain/tema";
import { sesionActual } from "@/server/proteccion";
import { LoginForm } from "./LoginForm";

const BENEFICIOS = [
  { icono: "calendario", texto: "El calendario de carreras de la zona" },
  { icono: "lapiz", texto: "Vota tu asistencia en cada carrera" },
  { icono: "bandeja", texto: "Revisa lo que encuentra el bot" },
] as const;

export default async function PaginaLogin() {
  if ((await sesionActual()) !== null) redirect("/");
  const tema = temaDesde((await cookies()).get(NOMBRE_COOKIE_TEMA)?.value);

  return (
    <>
      <header className="border-b-2 border-borde-fuerte bg-tinta text-tinta-texto">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <MarcaGrupo />
            <span className="font-display text-lg leading-none font-extrabold tracking-tight">
              Grupo Running
            </span>
          </div>
          <div className="ml-auto">
            <BotonTema temaInicial={tema} />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-10 px-4 py-10 md:grid-cols-[1.1fr_1fr] md:items-center">
        <section className="flex flex-col gap-5 border-b-2 border-texto pb-8 md:border-r-2 md:border-b-0 md:pr-10 md:pb-0">
          <p className="flex items-center gap-2 text-sm font-semibold text-texto-suave">
            <Icono nombre="pin" />
            Puerto Montt y alrededores
          </p>
          <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
            Carreras del grupo
          </h1>
          <p className="max-w-md text-sm text-texto-suave">
            Cinco amigos, un solo calendario. Revisa las carreras aprobadas,
            vota tu asistencia y decide cuáles son para el grupo.
          </p>
          <ul className="grid gap-3 text-sm text-texto">
            {BENEFICIOS.map((beneficio) => (
              <li key={beneficio.texto} className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-control bg-superficie-alt">
                  <Icono nombre={beneficio.icono} />
                </span>
                <span className="font-semibold">{beneficio.texto}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="titulo-acceso"
          className="flex flex-col gap-5 rounded-bloque border-2 border-texto bg-superficie p-6 shadow-suave"
        >
          <header className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-control bg-acento text-acento-texto">
              <Icono nombre="usuarios" />
            </span>
            <div className="flex flex-col">
              <h2
                id="titulo-acceso"
                className="font-display text-2xl leading-tight font-extrabold text-texto"
              >
                Entrar
              </h2>
              <p className="text-sm text-texto-suave">
                Escribe tu nombre de usuario. La sesión queda guardada en este
                navegador.
              </p>
            </div>
          </header>
          <LoginForm />
        </section>
      </main>
    </>
  );
}
