import { cn } from '../lib/cn.js';

/** Ancho máximo común y márgenes laterales del sistema de diseño. */
export default function Contenedor({ className, children }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-gutter sm:px-8', className)}>{children}</div>;
}
