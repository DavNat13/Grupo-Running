import Link from "next/link";
import { Icono } from "@/components/icons/Icono";
import {
  celdasDelMes,
  mesVecino,
  textoMes,
  type Mes,
} from "@/domain/calendario";

const DIAS_SEMANA = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

type Props = {
  mes: Mes;
  conteoPorDia: Record<string, number>;
  diaSeleccionado: string | null;
  hoy: string;
};

function tituloMes(mes: Mes): string {
  const texto = new Intl.DateTimeFormat("es-CL", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(mes.anio, mes.mes - 1, 1)));
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Cada estado tiene un color propio y legible. Hoy: amarillo. Con carrera: celeste suave. Selección: carbón.
function estiloDia(
  conCarrera: boolean,
  esHoy: boolean,
  seleccionado: boolean,
): string {
  if (seleccionado) return "bg-texto text-fondo font-bold";
  if (esHoy)
    return "bg-acento text-acento-texto font-extrabold ring-2 ring-inset ring-tinta";
  if (conCarrera)
    return "bg-primario-suave text-texto font-bold hover:bg-primario hover:text-primario-texto";
  return "text-texto-suave";
}

// Calendario mensual de solo lectura. Los días con carreras enlazan a su lista.
export function Calendario({ mes, conteoPorDia, diaSeleccionado, hoy }: Props) {
  const anterior = textoMes(mesVecino(mes, -1));
  const siguiente = textoMes(mesVecino(mes, 1));

  return (
    <section
      aria-labelledby="titulo-calendario"
      className="border-2 border-borde-fuerte bg-superficie p-4"
    >
      <div className="flex items-center justify-between gap-3">
        <Link
          href={`/?mes=${anterior}`}
          aria-label="Mes anterior"
          className="grid size-11 place-items-center rounded-control border-2 border-borde-fuerte text-texto hover:bg-acento hover:text-acento-texto focus-visible:outline-2 focus-visible:outline-foco"
        >
          <Icono nombre="flecha-izquierda" />
        </Link>
        <h2
          id="titulo-calendario"
          className="font-display text-xl font-extrabold text-texto"
        >
          {tituloMes(mes)}
        </h2>
        <Link
          href={`/?mes=${siguiente}`}
          aria-label="Mes siguiente"
          className="grid size-11 place-items-center rounded-control border-2 border-borde-fuerte text-texto hover:bg-acento hover:text-acento-texto focus-visible:outline-2 focus-visible:outline-foco"
        >
          <Icono nombre="flecha-derecha" />
        </Link>
      </div>

      <ul
        className="mt-4 grid grid-cols-7 gap-1"
        aria-label="Días de la semana"
      >
        {DIAS_SEMANA.map((nombre) => (
          <li
            key={nombre}
            className="pb-1 text-center text-sm font-semibold text-texto-suave"
          >
            {nombre}
          </li>
        ))}
      </ul>

      <ul className="mt-1 grid grid-cols-7 gap-1" aria-label="Días del mes">
        {celdasDelMes(mes).map((celda, indice) => {
          if (celda.fecha === null || celda.dia === null) {
            return (
              <li
                key={`vacio-${indice}`}
                aria-hidden="true"
                className="min-h-14"
              />
            );
          }
          const cantidad = conteoPorDia[celda.fecha] ?? 0;
          const esHoy = celda.fecha === hoy;
          const seleccionado = celda.fecha === diaSeleccionado;
          const base = `flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-control text-base max-sm:min-h-12 ${estiloDia(cantidad > 0, esHoy, seleccionado)}`;

          if (cantidad === 0) {
            return (
              <li key={celda.fecha} className={base}>
                <span>{celda.dia}</span>
              </li>
            );
          }

          return (
            <li key={celda.fecha}>
              <Link
                href={`/?mes=${textoMes(mes)}&dia=${celda.fecha}`}
                aria-label={`${celda.dia}: ${cantidad} ${cantidad === 1 ? "carrera" : "carreras"}`}
                aria-current={seleccionado ? "date" : undefined}
                className={`${base} w-full focus-visible:outline-2 focus-visible:outline-foco`}
              >
                <span>{celda.dia}</span>
                <span aria-hidden="true" className="flex gap-0.5">
                  {Array.from({ length: Math.min(cantidad, 3) }, (_, punto) => (
                    <span key={punto} className="size-1.5 bg-current" />
                  ))}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
