import Contenedor from './Contenedor.jsx';
import { cn } from '../lib/cn.js';

/** Sección con antetítulo y título. Toda la separación vertical sale del token --spacing-seccion. */
export default function Seccion({ id, antetitulo, titulo, entradilla, className, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={cn('scroll-mt-20 py-seccion', className)}>
      <Contenedor>
        <p className="text-sm font-bold tracking-[0.18em] text-agua-700 uppercase dark:text-agua-300">
          {antetitulo}
        </p>
        <h2 id={`${id}-titulo`} className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">
          {titulo}
        </h2>
        {entradilla && (
          <p className="mt-4 max-w-2xl text-lg text-barro-800 dark:text-barro-200">{entradilla}</p>
        )}
        <div className="mt-10 lg:mt-14">{children}</div>
      </Contenedor>
    </section>
  );
}
