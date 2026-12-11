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

// "diciembre de 2026" -> "Diciembre de 2026". Solo la primera letra en mayúscula, como pide el español.
function tituloMes(mes: Mes): string {
  const texto = new Intl.DateTimeFormat("es-CL", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(mes.anio, mes.mes - 1, 1)));
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Calendario mensual de solo lectura. Los días con carreras enlazan a su lista.
export function Calendario({ mes, conteoPorDia, diaSeleccionado, hoy }: Props) {
  const anterior = textoMes(mesVecino(mes, -1));
  const siguiente = textoMes(mesVecino(mes, 1));

  return (
    <section
      aria-labelledby="titulo-calendario"
      className="rounded-bloque border border-borde bg-superficie p-4 shadow-sm"
    >
      <div className="flex items-center justify-between gap-3">
        <Link
          href={`/?mes=${anterior}`}
          aria-label="Mes anterior"
          className="grid size-11 place-items-center rounded-control border border-borde text-texto focus-visible:outline-2 focus-visible:outline-foco"
        >
          <Icono nombre="flecha-izquierda" />
        </Link>
        <h2 id="titulo-calendario" className="text-base font-bold text-texto">
          {tituloMes(mes)}
        </h2>
        <Link
          href={`/?mes=${siguiente}`}
          aria-label="Mes siguiente"
          className="grid size-11 place-items-center rounded-control border border-borde text-texto focus-visible:outline-2 focus-visible:outline-foco"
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
            className="pb-1 text-center text-xs font-semibold uppercase text-texto-suave"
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
                className="min-h-12"
              />
            );
          }
          const cantidad = conteoPorDia[celda.fecha] ?? 0;
          const esHoy = celda.fecha === hoy;
          const seleccionado = celda.fecha === diaSeleccionado;
          const base = `flex min-h-12 flex-col items-center justify-center rounded-control text-sm max-sm:min-h-11 ${
            esHoy ? "ring-1 ring-primario" : ""
          }`;

          if (cantidad === 0) {
            return (
              <li
                key={celda.fecha}
                className={`${base} text-texto-suave opacity-60`}
              >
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
                className={`${base} w-full font-semibold focus-visible:outline-2 focus-visible:outline-foco ${
                  seleccionado
                    ? "bg-primario text-primario-texto"
                    : "bg-primario-suave text-texto"
                }`}
              >
                <span>{celda.dia}</span>
                <span aria-hidden="true" className="mt-0.5 flex gap-0.5">
                  {Array.from({ length: Math.min(cantidad, 3) }, (_, punto) => (
                    <span
                      key={punto}
                      className="size-1.5 rounded-full bg-current"
                    />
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
