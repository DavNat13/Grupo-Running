import { TarjetaPendiente } from "@/components/carreras/TarjetaPendiente";
import { Cabecera } from "@/components/layout/Cabecera";
import { EstadoVacio } from "@/components/ui/EstadoVacio";
import { listarPendientes } from "@/server/carreras-gestion";
import { exigirSesion } from "@/server/proteccion";

export default async function PaginaPendientes() {
  await exigirSesion();
  const pendientes = await listarPendientes();

  return (
    <>
      <Cabecera />
      <main className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6">
        <header className="flex flex-col gap-1">
          <h1 className="text-xl font-bold text-texto">Pendientes</h1>
          <p className="text-sm text-texto-suave">
            Estas carreras no aparecen en el calendario hasta que el grupo las
            apruebe.
          </p>
        </header>

        {pendientes.length === 0 ? (
          <EstadoVacio titulo="No hay carreras pendientes." />
        ) : (
          <div className="grid gap-4">
            {pendientes.map((carrera) => (
              <TarjetaPendiente key={carrera.id} carrera={carrera} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
