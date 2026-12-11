import { notFound } from "next/navigation";
import {
  FormularioCarrera,
  type ValoresCarrera,
} from "@/components/carreras/FormularioCarrera";
import { Cabecera } from "@/components/layout/Cabecera";
import { editarCarrera } from "@/server/carreras-acciones";
import { carreraPendientePorId } from "@/server/carreras-gestion";
import { exigirSesion } from "@/server/proteccion";

type Parametros = Promise<{ id: string }>;

export default async function PaginaEditarPendiente({
  params,
}: {
  params: Parametros;
}) {
  await exigirSesion();
  const { id } = await params;

  const carrera = await carreraPendientePorId(id);
  if (carrera === null) notFound();

  const valores: ValoresCarrera = {
    nombre: carrera.nombre,
    edicion: carrera.edicion ?? "",
    distancia: carrera.distancia,
    fecha: carrera.fecha,
    hora: carrera.hora ? carrera.hora.slice(0, 5) : "",
    lugar: carrera.lugar,
    costo_tipo: carrera.costo_tipo,
    monto: carrera.monto ?? "",
    link: carrera.link ?? "",
    fuente: carrera.fuente,
    notas: carrera.notas ?? "",
  };

  return (
    <>
      <Cabecera />
      <main className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6">
        <h1 className="text-xl font-bold text-texto">
          Editar carrera pendiente
        </h1>
        <FormularioCarrera
          accion={editarCarrera}
          id={carrera.id}
          valores={valores}
          textoBoton="Guardar cambios"
          mensajeExito="Cambios guardados."
        />
      </main>
    </>
  );
}
