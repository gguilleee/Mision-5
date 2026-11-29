import { cn } from '../lib/cn.js';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 font-bold transition ' +
  'focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-agua-500 focus-visible:ring-offset-2 ' +
  'focus-visible:ring-offset-cal dark:focus-visible:ring-agua-300 dark:focus-visible:ring-offset-noche-900 ' +
  'active:scale-95 cursor-pointer';

const variantes = {
  primario:
    'bg-barro-600 text-cal shadow-barro hover:bg-barro-700 dark:bg-barro-400 dark:text-noche-900 dark:hover:bg-barro-300',
  secundario:
    'border-2 border-barro-700 text-barro-800 hover:bg-barro-100 dark:border-barro-300 dark:text-barro-100 dark:hover:bg-noche-700',
  agua: 'bg-agua-700 text-cal hover:bg-agua-500 dark:bg-agua-300 dark:text-noche-900 dark:hover:bg-agua-200',
};

/** Botón o enlace con aspecto de botón. `href` lo convierte en <a>. */
export default function Boton({ variante = 'primario', href, className, children, ...props }) {
  const clases = cn(base, variantes[variante], className);
  return href ? (
    <a href={href} className={clases} {...props}>
      {children}
    </a>
  ) : (
    <button className={clases} {...props}>
      {children}
    </button>
  );
}
