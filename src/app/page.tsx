import { cerrarSesion } from "@/server/acceso";
import { exigirSesion } from "@/server/proteccion";

export default async function PaginaInicio() {
  const persona = await exigirSesion();

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-lg font-bold text-texto">Carreras Puerto Montt</h1>
        <form action={cerrarSesion}>
          <button
            type="submit"
            className="min-h-11 rounded-control border border-borde bg-superficie px-4 text-sm font-semibold text-texto"
          >
            Cerrar sesión de {persona.nombre}
          </button>
        </form>
      </header>
      <p className="text-texto-suave">El calendario se agrega en la fase 4.</p>
    </main>
  );
}
