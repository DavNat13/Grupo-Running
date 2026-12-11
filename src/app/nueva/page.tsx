import { CargaAsistida } from "@/components/carreras/CargaAsistida";
import { Cabecera } from "@/components/layout/Cabecera";
import { exigirSesion } from "@/server/proteccion";

export default async function PaginaNuevaCarrera() {
  await exigirSesion();

  return (
    <>
      <Cabecera />
      <main className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6">
        <header className="flex flex-col gap-1">
          <h1 className="text-xl font-bold text-texto">Cargar una carrera</h1>
          <p className="text-sm text-texto-suave">
            La carrera queda pendiente hasta que el grupo la apruebe.
          </p>
        </header>
        <CargaAsistida />
      </main>
    </>
  );
}
