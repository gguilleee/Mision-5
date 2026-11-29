/** Botijo dibujado en SVG. La gota del pitorro cae en bucle si el usuario no ha pedido menos movimiento. */
export default function Ilustracion({ className }) {
  return (
    <svg viewBox="0 0 320 320" className={className} role="img" aria-labelledby="ilustracion-titulo">
      <title id="ilustracion-titulo">Botijo Cántaro de barro con una gota de agua cayendo del pitorro</title>
      <circle cx="160" cy="170" r="140" className="fill-agua-200 dark:fill-noche-700" />
      <ellipse cx="150" cy="292" rx="96" ry="12" className="fill-barro-900/15 dark:fill-black/40" />
      {/* Asa */}
      <path
        d="M104 102c0-40 92-40 92 0"
        fill="none"
        strokeWidth="14"
        strokeLinecap="round"
        className="stroke-barro-700 dark:stroke-barro-400"
      />
      {/* Cuerpo */}
      <path
        d="M150 92c-12 0-20 8-20 18v8c-44 14-76 52-76 96 0 50 44 78 96 78s96-28 96-78c0-44-32-82-76-96v-8c0-10-8-18-20-18z"
        className="fill-barro-500 dark:fill-barro-500"
      />
      <path
        d="M150 132c-40 10-70 44-70 84 0 18 8 34 22 45"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        className="stroke-barro-300/60"
      />
      {/* Franja decorativa */}
      <path d="M62 200c56 18 120 18 176 0" fill="none" strokeWidth="6" className="stroke-cal/80" />
      {/* Pitorro */}
      <path d="M222 150l42-34" strokeWidth="16" strokeLinecap="round" className="stroke-barro-600" />
      {/* Gota */}
      <path
        d="M272 120c0 0-8 10-8 16a8 8 0 0016 0c0-6-8-16-8-16z"
        className="fill-agua-500 motion-safe:animate-gotear motion-reduce:opacity-100 dark:fill-agua-300"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      />
    </svg>
  );
}
