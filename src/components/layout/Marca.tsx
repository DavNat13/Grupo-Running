// Logo propio: una pista con tres trazos de velocidad y una silueta corriendo.
// Se dibuja con trazos SVG, sin librerías de íconos.
export function MarcaGrupo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`grid size-10 shrink-0 place-items-center rounded-control bg-acento text-tinta shadow-[3px_3px_0_0_var(--gr-tinta)] ${className}`}
    >
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        focusable="false"
        className="size-7 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round]"
      >
        <path d="M4 14.5h7M3 20h9M5 25.5h6" strokeWidth="2.2" />
        <circle
          cx="25.5"
          cy="9.5"
          r="3.2"
          className="fill-current stroke-none"
        />
        <path
          d="M22.5 15.5l-4.5 6.5 4.5 3.5-1.5 7.5M18 22l-4.5 4-.5 6.5M22.5 15.5l5.5 3.5-2.5 3.5"
          strokeWidth="3"
        />
      </svg>
    </span>
  );
}
