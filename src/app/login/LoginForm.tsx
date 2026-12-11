"use client";

import { useActionState } from "react";
import { entrar, type EstadoAcceso } from "@/server/acceso";

const ESTADO_INICIAL: EstadoAcceso = { error: null };

export function LoginForm() {
  const [estado, accion, pendiente] = useActionState(entrar, ESTADO_INICIAL);

  return (
    <form action={accion} autoComplete="off" className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="usuario" className="text-sm font-semibold text-texto">
          Nombre de usuario
        </label>
        <input
          id="usuario"
          name="usuario"
          type="text"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          maxLength={20}
          aria-invalid={estado.error !== null}
          aria-describedby={estado.error !== null ? "error-acceso" : undefined}
          className="min-h-11 rounded-control border border-borde bg-superficie px-3 text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-foco"
        />
        <p
          id="error-acceso"
          role="alert"
          className="min-h-5 text-sm text-peligro"
        >
          {estado.error ?? ""}
        </p>
      </div>
      <button
        type="submit"
        disabled={pendiente}
        className="min-h-11 rounded-control cursor-pointer bg-primario px-4 font-semibold text-primario-texto transition-colors duration-150 hover:bg-primario-fuerte active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pendiente ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
