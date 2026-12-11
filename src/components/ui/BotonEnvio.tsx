"use client";

import type { ComponentProps, ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { Boton } from "@/components/ui/Boton";

type Props = {
  variante?: ComponentProps<typeof Boton>["variante"];
  pendienteTexto: string;
  children: ReactNode;
  deshabilitado?: boolean;
};

// Botón de envío que se bloquea y muestra su estado mientras la acción está en curso.
export function BotonEnvio({
  variante,
  pendienteTexto,
  children,
  deshabilitado = false,
}: Props) {
  const { pending } = useFormStatus();
  return (
    <Boton
      type="submit"
      variante={variante}
      disabled={pending || deshabilitado}
      aria-busy={pending}
    >
      {pending ? pendienteTexto : children}
    </Boton>
  );
}
