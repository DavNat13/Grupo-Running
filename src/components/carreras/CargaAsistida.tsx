"use client";

import { useState, useTransition } from "react";
import { crearCarrera } from "@/server/carreras-acciones";
import { proponerDesdeTexto } from "@/server/propuesta-acciones";
import { LIMITE_TEXTO } from "@/schemas/propuesta";
import { FormularioCarrera, type ValoresCarrera } from "./FormularioCarrera";

// Carga asistida: la persona pega el texto de una publicación, revisa la propuesta y guarda como pendiente.
export function CargaAsistida() {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [propuesta, setPropuesta] = useState<ValoresCarrera | null>(null);
  const [version, setVersion] = useState(0);
  const [pendiente, iniciar] = useTransition();

  function proponer() {
    setError(null);
    iniciar(async () => {
      const resultado = await proponerDesdeTexto(texto);
      if (resultado.ok) {
        setPropuesta(resultado.valores);
        setVersion((anterior) => anterior + 1);
      } else {
        setError(resultado.error);
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <section
        aria-labelledby="titulo-pegar"
        className="flex flex-col gap-3 rounded-bloque border border-borde bg-superficie p-4"
      >
        <h2 id="titulo-pegar" className="text-base font-bold text-texto">
          Pegar el texto de una publicación (opcional)
        </h2>
        <p className="text-sm text-texto-suave">
          Pega solo el texto público de la carrera. No incluyas nombres,
          teléfonos ni correos de personas.
        </p>
        <label htmlFor="texto-pegado" className="sr-only">
          Texto de la publicación
        </label>
        <textarea
          id="texto-pegado"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          maxLength={LIMITE_TEXTO}
          rows={5}
          className="w-full rounded-control border border-borde bg-superficie p-3 text-sm text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-foco"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-texto-suave">
            {texto.length} / {LIMITE_TEXTO}
          </span>
          <button
            type="button"
            onClick={proponer}
            disabled={pendiente || texto.trim().length === 0}
            className="min-h-11 rounded-control border border-borde cursor-pointer bg-superficie px-4 text-sm font-semibold text-texto transition-colors duration-150 hover:bg-superficie-alt active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pendiente ? "Leyendo el texto..." : "Proponer datos"}
          </button>
        </div>
        {error ? (
          <p role="alert" className="text-sm text-peligro">
            {error}
          </p>
        ) : null}
      </section>

      <FormularioCarrera
        key={version}
        accion={crearCarrera}
        valores={propuesta ?? {}}
        origen={propuesta ? "texto" : "manual"}
        textoBoton="Guardar como pendiente"
        mensajeExito="Carrera guardada como pendiente. Revísala en Pendientes."
      />
    </div>
  );
}
