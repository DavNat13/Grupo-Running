import type { Persona } from "@/domain/usuarios";
import {
  ETIQUETA_SIN_VOTO,
  ETIQUETA_VOTO,
  inicial,
  type VotoTexto,
} from "@/domain/votos";
import { Etiqueta } from "@/components/ui/Etiqueta";

const TONO: Record<VotoTexto, "voy" | "no-voy" | "tal-vez"> = {
  voy: "voy",
  no_voy: "no-voy",
  tal_vez: "tal-vez",
};

type Props = {
  personas: Persona[];
  votos: Record<string, VotoTexto>;
};

// Lista de las personas del grupo con su voto. El estado se lee por texto, no solo por color.
export function AsistenciaPersonas({ personas, votos }: Props) {
  return (
    <ul aria-label="Asistencia del grupo" className="grid gap-2">
      {personas.map((persona) => {
        const voto = votos[persona.usuario];
        return (
          <li
            key={persona.usuario}
            className="flex items-center justify-between gap-3 rounded-control border border-borde bg-superficie px-3 py-2"
          >
            <span className="flex items-center gap-2 font-medium text-texto">
              <span
                aria-hidden="true"
                className="grid size-8 place-items-center rounded-full bg-superficie-alt text-xs font-bold text-texto-suave"
              >
                {inicial(persona.nombre)}
              </span>
              {persona.nombre}
            </span>
            {voto ? (
              <Etiqueta tono={TONO[voto]}>{ETIQUETA_VOTO[voto]}</Etiqueta>
            ) : (
              <Etiqueta>{ETIQUETA_SIN_VOTO}</Etiqueta>
            )}
          </li>
        );
      })}
    </ul>
  );
}
