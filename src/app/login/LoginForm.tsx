"use client";

import { useActionState } from "react";
import { Icono } from "@/components/icons/Icono";
import { entrar, type EstadoAcceso } from "@/server/acceso";

const ESTADO_INICIAL: EstadoAcceso = { error: null };

export function LoginForm() {
  const [estado, accion, pendiente] = useActionState(entrar, ESTADO_INICIAL);

  return (
    <form action={accion} autoComplete="off" className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="usuario"
          className="flex items-center gap-2 text-sm font-bold text-texto"
        >
          <Icono nombre="usuarios" />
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
          className="min-h-12 rounded-control border-2 border-texto bg-fondo px-4 text-base font-semibold text-texto transition-colors focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-foco"
        />
        <p
          id="error-acceso"
          role="alert"
          className="min-h-5 text-sm font-semibold text-peligro"
        >
          {estado.error ?? ""}
        </p>
      </div>
      <button
        type="submit"
        disabled={pendiente}
        className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-control border-2 border-tinta bg-acento px-5 font-bold text-acento-texto transition-colors duration-150 hover:bg-primario active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-foco disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pendiente ? "Entrando..." : "Entrar"}
        {pendiente ? null : <Icono nombre="flecha-derecha" />}
      </button>
    </form>
  );
}
