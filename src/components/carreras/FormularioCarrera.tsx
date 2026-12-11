"use client";

import { useActionState, type ReactNode } from "react";
import type { EstadoFormulario } from "@/server/carreras-acciones";

export type ValoresCarrera = Partial<Record<CampoCarrera, string>>;
export type CampoCarrera =
  | "nombre"
  | "edicion"
  | "distancia"
  | "fecha"
  | "hora"
  | "lugar"
  | "costo_tipo"
  | "monto"
  | "link"
  | "fuente"
  | "notas";

type Props = {
  accion: (
    previo: EstadoFormulario,
    datos: FormData,
  ) => Promise<EstadoFormulario>;
  valores?: ValoresCarrera;
  id?: string;
  textoBoton: string;
  mensajeExito: string;
  origen?: "manual" | "texto";
};

const CLASE_CAMPO =
  "min-h-11 w-full rounded-control border border-borde bg-superficie px-3 text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-foco";

function Campo({
  nombre,
  etiqueta,
  children,
}: {
  nombre: string;
  etiqueta: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={nombre} className="text-sm font-semibold text-texto">
        {etiqueta}
      </label>
      {children}
    </div>
  );
}

// Formulario de carrera. Se usa para cargar una nueva y para editar una pendiente.
export function FormularioCarrera({
  accion,
  valores = {},
  id,
  textoBoton,
  mensajeExito,
  origen = "manual",
}: Props) {
  const [estado, enviar, pendiente] = useActionState(accion, {
    error: null,
    exito: false,
  });

  return (
    <form action={enviar} className="grid gap-4 sm:grid-cols-2">
      {id ? <input type="hidden" name="id" value={id} /> : null}
      <input type="hidden" name="origen" value={origen} />

      <div className="sm:col-span-2">
        <Campo nombre="nombre" etiqueta="Nombre de la carrera">
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            maxLength={120}
            defaultValue={valores.nombre}
            className={CLASE_CAMPO}
          />
        </Campo>
      </div>

      <Campo nombre="edicion" etiqueta="Edición (opcional)">
        <input
          id="edicion"
          name="edicion"
          type="text"
          maxLength={60}
          defaultValue={valores.edicion}
          className={CLASE_CAMPO}
        />
      </Campo>

      <Campo nombre="distancia" etiqueta="Distancias">
        <input
          id="distancia"
          name="distancia"
          type="text"
          required
          maxLength={80}
          placeholder="21K · 10K · 5K"
          defaultValue={valores.distancia}
          className={CLASE_CAMPO}
        />
      </Campo>

      <Campo nombre="fecha" etiqueta="Fecha">
        <input
          id="fecha"
          name="fecha"
          type="date"
          required
          defaultValue={valores.fecha}
          className={CLASE_CAMPO}
        />
      </Campo>

      <Campo nombre="hora" etiqueta="Hora (opcional)">
        <input
          id="hora"
          name="hora"
          type="time"
          defaultValue={valores.hora}
          className={CLASE_CAMPO}
        />
      </Campo>

      <div className="sm:col-span-2">
        <Campo nombre="lugar" etiqueta="Lugar">
          <input
            id="lugar"
            name="lugar"
            type="text"
            required
            maxLength={200}
            defaultValue={valores.lugar}
            className={CLASE_CAMPO}
          />
        </Campo>
      </div>

      <Campo nombre="costo_tipo" etiqueta="Costo">
        <select
          id="costo_tipo"
          name="costo_tipo"
          required
          defaultValue={valores.costo_tipo ?? "por_confirmar"}
          className={CLASE_CAMPO}
        >
          <option value="gratis">Gratis</option>
          <option value="por_confirmar">Por confirmar</option>
          <option value="paga">Paga</option>
        </select>
      </Campo>

      <Campo nombre="monto" etiqueta="Monto (opcional)">
        <input
          id="monto"
          name="monto"
          type="text"
          maxLength={40}
          placeholder="$15.000"
          defaultValue={valores.monto}
          className={CLASE_CAMPO}
        />
      </Campo>

      <div className="sm:col-span-2">
        <Campo nombre="link" etiqueta="Link de inscripción (opcional)">
          <input
            id="link"
            name="link"
            type="url"
            maxLength={500}
            placeholder="https://"
            defaultValue={valores.link}
            className={CLASE_CAMPO}
          />
        </Campo>
      </div>

      <div className="sm:col-span-2">
        <Campo nombre="fuente" etiqueta="Fuente">
          <input
            id="fuente"
            name="fuente"
            type="text"
            required
            maxLength={120}
            placeholder="corre.cl, Instagram del organizador..."
            defaultValue={valores.fuente}
            className={CLASE_CAMPO}
          />
        </Campo>
      </div>

      <div className="sm:col-span-2">
        <Campo nombre="notas" etiqueta="Notas (opcional)">
          <textarea
            id="notas"
            name="notas"
            maxLength={1000}
            rows={3}
            defaultValue={valores.notas}
            className={`${CLASE_CAMPO} py-2`}
          />
        </Campo>
      </div>

      <div className="sm:col-span-2 flex flex-col gap-3">
        <p role="alert" className="min-h-5 text-sm text-peligro">
          {estado.error ?? ""}
        </p>
        {estado.exito ? (
          <p role="status" className="text-sm font-semibold text-exito">
            {mensajeExito}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pendiente}
          className="min-h-11 w-full rounded-control cursor-pointer bg-primario px-4 font-semibold text-primario-texto transition-colors duration-150 hover:bg-primario-fuerte active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {pendiente ? "Guardando..." : textoBoton}
        </button>
      </div>
    </form>
  );
}
