import { TRAZOS, type NombreIcono } from "./trazos";

type Props = {
  nombre: NombreIcono;
  className?: string;
};

// Icono decorativo: el texto que lo acompaña da el significado, por eso se oculta a lectores de pantalla.
export function Icono({ nombre, className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={`size-[18px] shrink-0 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}
    >
      {TRAZOS[nombre]}
    </svg>
  );
}
