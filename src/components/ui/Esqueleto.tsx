// Bloque de carga con la misma proporción que una tarjeta, para que la pantalla no salte al cargar.
export function Esqueleto({ alto = "h-28" }: { alto?: string }) {
  return (
    <div
      role="status"
      aria-label="Cargando"
      className={`${alto} animate-pulse rounded-bloque bg-superficie-alt motion-reduce:animate-none`}
    />
  );
}
