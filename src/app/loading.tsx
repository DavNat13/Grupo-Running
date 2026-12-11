// Se muestra al instante mientras la página carga datos: la navegación se siente inmediata.
export default function Cargando() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6"
    >
      <span className="sr-only">Cargando</span>
      <div className="h-28 animate-pulse rounded-bloque bg-superficie-alt" />
      <div className="h-24 animate-pulse rounded-bloque bg-superficie-alt" />
      <div className="h-72 animate-pulse rounded-bloque bg-superficie-alt" />
    </div>
  );
}
