import Contenedor from './Contenedor.jsx';
import Boton from './Boton.jsx';
import Ilustracion from './Ilustracion.jsx';

/** Portada: una columna en móvil y dos a partir de lg (grid), con la ilustración a la derecha. */
export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="overflow-hidden pt-10 pb-seccion lg:pt-16"
    >
      <Contenedor className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="motion-safe:animate-aparecer">
          <p className="inline-flex items-center gap-2 rounded-full bg-agua-200 px-4 py-1.5 text-sm font-bold text-agua-700 dark:bg-noche-700 dark:text-agua-300">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-agua-500 dark:bg-agua-300" /> 0
            vatios · 100 % barro de La Rambla
          </p>
          <h1
            id="inicio-titulo"
            className="mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            El botijo de tu abuela, <span className="text-barro-600 dark:text-barro-300">rediseñado</span>{' '}
            para tu escritorio.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-barro-800 sm:text-xl dark:text-barro-200">
            Cántaro enfría el agua hasta 12 °C por debajo del ambiente sin enchufe, sin hielo y sin plástico.
            Solo barro poroso, evaporación y un diseño que da gusto tener a la vista.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Boton href="#reservar">Reservar el mío</Boton>
            <Boton href="#como-funciona" variante="secundario">
              ¿Cómo enfría sin luz?
            </Boton>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm motion-safe:animate-aparecer motion-safe:[animation-delay:150ms] sm:max-w-md lg:max-w-none">
          <Ilustracion className="h-auto w-full" />
        </div>
      </Contenedor>
    </section>
  );
}
