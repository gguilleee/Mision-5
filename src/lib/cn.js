import clsx from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// tailwind-merge no conoce los tokens propios de @theme que no son colores ni fuentes:
// se le registran para que resuelva bien los conflictos (rounded-cantaro frente a rounded-full…).
const twMerge = extendTailwindMerge({
  extend: { theme: { radius: ['cantaro'], shadow: ['barro'], spacing: ['gutter', 'seccion'] } },
});

/** Combina clases condicionales (clsx) y resuelve conflictos de Tailwind (tailwind-merge). */
export const cn = (...clases) => twMerge(clsx(clases));
