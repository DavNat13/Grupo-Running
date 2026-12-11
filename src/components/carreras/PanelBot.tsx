import { Icono } from "@/components/icons/Icono";
import { BotonEnvio } from "@/components/ui/BotonEnvio";
import { tiempoRelativo } from "@/domain/bot-ejecuciones";
import { actualizarBot } from "@/server/bot-acciones";
import { estadoBot } from "@/server/bot-estado";

const MENSAJES: Record<
  string,
  { tono: "exito" | "aviso" | "error"; texto: string }
> = {
  ok: {
    tono: "exito",
    texto:
      "Búsqueda pedida. Tarda unos minutos: recarga la página para ver las novedades.",
  },
  espera: {
    tono: "aviso",
    texto:
      "Ya se buscó hace poco. Espera unos minutos antes de volver a pedirlo.",
  },
  "sin-configurar": {
    tono: "error",
    texto:
      "Falta configurar el token de GitHub en Vercel (GITHUB_DISPATCH_TOKEN).",
  },
  error: {
    tono: "error",
    texto: "No se pudo pedir la búsqueda. Intenta de nuevo más tarde.",
  },
};

// Estado del bot de búsqueda y botón para pedir una búsqueda ahora.
export async function PanelBot({ aviso }: { aviso?: string }) {
  const estado = await estadoBot();
  const ahora = estado.ahora;
  const configurado = (process.env.GITHUB_DISPATCH_TOKEN ?? "") !== "";
  const mensaje =
    aviso !== undefined && Object.hasOwn(MENSAJES, aviso)
      ? MENSAJES[aviso]
      : undefined;
  const referencia = estado.ultimaTerminada ?? estado.ultimoInicio;

  return (
    <section
      aria-labelledby="titulo-bot"
      className="flex flex-col gap-4 rounded-bloque border-2 border-texto bg-superficie p-5"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2
            id="titulo-bot"
            className="flex items-center gap-2 text-base font-extrabold text-texto"
          >
            <Icono nombre="bandeja" />
            Bot de búsqueda
          </h2>
          <p className="text-sm text-texto-suave">
            Busca carreras en las páginas de la región y las deja como
            pendientes.
          </p>
        </div>
        <form action={actualizarBot}>
          <BotonEnvio
            variante="primario"
            pendienteTexto="Pidiendo búsqueda..."
            deshabilitado={!configurado || !estado.puedeActualizar}
          >
            <Icono nombre="check" />
            Actualizar bot
          </BotonEnvio>
        </form>
      </header>

      <dl className="grid gap-4 text-sm sm:grid-cols-3">
        <div className="flex flex-col gap-0.5 border-l-4 border-primario pl-3">
          <dt className="text-xs font-semibold text-texto-suave">
            Última búsqueda
          </dt>
          <dd className="font-semibold text-texto">
            {referencia === null
              ? "Todavía no hay registros"
              : tiempoRelativo(referencia, ahora)}
          </dd>
        </div>
        <div className="flex flex-col gap-0.5 border-l-4 border-primario pl-3">
          <dt className="text-xs font-semibold text-texto-suave">
            Carreras nuevas
          </dt>
          <dd className="font-semibold text-texto">{estado.nuevas}</dd>
        </div>
        <div className="flex flex-col gap-0.5 border-l-4 border-primario pl-3">
          <dt className="text-xs font-semibold text-texto-suave">
            Fuentes correctas
          </dt>
          <dd className="font-semibold text-texto">
            {estado.fuentesOk} de {estado.fuentesOk + estado.fuentesFallidas}
          </dd>
        </div>
      </dl>

      {estado.enCurso ? (
        <p className="text-sm font-semibold text-texto">
          Hay una búsqueda en curso.
        </p>
      ) : null}
      {!configurado ? (
        <p className="text-sm text-texto-suave">
          El botón se activa cuando el token de GitHub está configurado.
        </p>
      ) : null}
      {mensaje ? (
        <p
          role={mensaje.tono === "error" ? "alert" : "status"}
          className={`rounded-control border-2 px-4 py-3 text-sm font-semibold ${
            mensaje.tono === "error"
              ? "border-peligro text-peligro"
              : "border-primario text-texto"
          }`}
        >
          {mensaje.texto}
        </p>
      ) : null}
    </section>
  );
}
