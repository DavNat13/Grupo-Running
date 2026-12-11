import { Icono } from "@/components/icons/Icono";
import { ETIQUETA_VOTO, type VotoTexto } from "@/domain/votos";
import { votar } from "@/server/votar";

const OPCIONES: {
  voto: VotoTexto;
  icono: "check" | "cerrar" | "ayuda";
  colores: string;
}[] = [
  {
    voto: "voy",
    icono: "check",
    colores: "data-[activo=true]:bg-voy-fondo data-[activo=true]:text-voy",
  },
  {
    voto: "no_voy",
    icono: "cerrar",
    colores:
      "data-[activo=true]:bg-no-voy-fondo data-[activo=true]:text-no-voy",
  },
  {
    voto: "tal_vez",
    icono: "ayuda",
    colores:
      "data-[activo=true]:bg-tal-vez-fondo data-[activo=true]:text-tal-vez",
  },
];

type Props = {
  carreraId: string;
  miVoto: VotoTexto | null;
};

// Botones de voto de la persona que tiene la sesión. Cada botón es un formulario que llama a la acción del servidor.
export function VotosBotones({ carreraId, miVoto }: Props) {
  return (
    <div
      role="group"
      aria-label="Tu asistencia"
      className="flex flex-wrap gap-2"
    >
      {OPCIONES.map((opcion) => {
        const activo = miVoto === opcion.voto;
        return (
          <form key={opcion.voto} action={votar}>
            <input type="hidden" name="carreraId" value={carreraId} />
            <button
              type="submit"
              name="voto"
              value={opcion.voto}
              aria-pressed={activo}
              data-activo={activo}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-borde bg-superficie px-4 text-sm font-semibold text-texto transition-colors hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-foco ${opcion.colores}`}
            >
              <Icono nombre={opcion.icono} />
              {ETIQUETA_VOTO[opcion.voto]}
            </button>
          </form>
        );
      })}
    </div>
  );
}
