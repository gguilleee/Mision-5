import { useState } from 'react';
import Contenedor from './Contenedor.jsx';
import Boton from './Boton.jsx';

/** Llamada a la acción final. El formulario es de demostración: no se envía a ningún servidor. */
export default function Reserva() {
  const [correo, setCorreo] = useState('');
  const [apuntado, setApuntado] = useState(false);

  function enviar(evento) {
    evento.preventDefault();
    setApuntado(true);
  }

  return (
    <section id="reservar" aria-labelledby="reservar-titulo" className="scroll-mt-20 py-seccion">
      <Contenedor>
        <div className="grid gap-8 rounded-cantaro bg-agua-700 p-8 text-cal sm:p-12 lg:grid-cols-2 lg:items-center dark:bg-agua-300 dark:text-noche-900">
          <div>
            <h2 id="reservar-titulo" className="text-3xl font-extrabold sm:text-4xl">
              La primera hornada sale en mayo.
            </h2>
            <p className="mt-3 text-lg text-agua-200 dark:text-noche-700">
              Son 300 piezas. Déjanos tu correo y te avisamos un día antes que al resto.
            </p>
          </div>

          {apuntado ? (
            <p
              role="status"
              className="rounded-2xl bg-cal p-5 text-lg font-bold text-agua-700 dark:bg-noche-900 dark:text-agua-300"
            >
              Hecho. Te escribiremos a {correo} cuando salga la hornada.
            </p>
          ) : (
            <form onSubmit={enviar} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="correo" className="sr-only">
                Tu correo electrónico
              </label>
              <input
                id="correo"
                type="email"
                required
                autoComplete="email"
                placeholder="tu@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                className="min-h-12 flex-1 rounded-full border-2 border-transparent bg-cal px-5 text-barro-900 placeholder:text-barro-700 focus-visible:border-barro-600 focus-visible:outline-hidden dark:bg-noche-900 dark:text-barro-100 dark:placeholder:text-barro-300"
              />
              <Boton type="submit" className="dark:bg-noche-900 dark:text-barro-100 dark:hover:bg-noche-700">
                Avisadme
              </Boton>
            </form>
          )}
        </div>
      </Contenedor>
    </section>
  );
}
