// Logo propio: silueta de corredor en zancada, de perfil, sobre un fondo acento.
// Se dibuja con trazos SVG, sin librerías de íconos.
export function MarcaGrupo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`grid size-10 shrink-0 place-items-center rounded-control bg-acento text-tinta shadow-[3px_3px_0_0_var(--gr-tinta)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className="size-7 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round]"
      >
        <circle
          cx="15.2"
          cy="4.4"
          r="2.3"
          className="fill-current stroke-none"
        />
        <path d="M13.2 8.4L10.4 13.2" strokeWidth="3.2" />
        <path d="M12.8 9.6L16.6 11.9L18.7 9.2" strokeWidth="2.2" />
        <path d="M12.2 9.4L8.6 10.8L6.6 8.6" strokeWidth="2.2" />
        <path d="M10.4 13.2L14.6 15.9L13.6 20.4L15.6 20.4" strokeWidth="2.6" />
        <path d="M10.4 13.2L7.8 17.4L4.2 18.6" strokeWidth="2.6" />
      </svg>
    </span>
  );
}
