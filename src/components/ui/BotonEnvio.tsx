"use client";

import type { ComponentProps, ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { Boton } from "@/components/ui/Boton";

type Props = {
  variante?: ComponentProps<typeof Boton>["variante"];
  pendienteTexto: string;
  children: ReactNode;
};

// Botón de envío que se bloquea y muestra su estado mientras la acción está en curso.
export function BotonEnvio({ variante, pendienteTexto, children }: Props) {
  const { pending } = useFormStatus();
  return (
    <Boton
      type="submit"
      variante={variante}
      disabled={pending}
      aria-busy={pending}
    >
      {pending ? pendienteTexto : children}
    </Boton>
  );
}
