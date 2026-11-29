import Seccion from './Seccion.jsx';
import Boton from './Boton.jsx';
import { cn } from '../lib/cn.js';

const MODELOS = [
  {
    nombre: 'Mini',
    precio: 39,
    capacidad: '0,9 L',
    para: 'La mesilla de noche',
    detalles: ['Tapón de corcho natural', 'Cabe en una estantería de 20 cm'],
  },
  {
    nombre: 'Escritorio',
    precio: 59,
    capacidad: '1,8 L',
    para: 'Tu mesa de trabajo o estudio',
    detalles: ['Base de corcho que no deja cerco', 'Pitorro antigoteo', 'Asa para servirte sin levantarte'],
    destacado: true,
  },
  {
    nombre: 'Patio',
    precio: 89,
    capacidad: '4 L',
    para: 'Comidas largas al aire libre',
    detalles: ['Grifo de latón', 'Soporte de hierro forjado'],
  },
];

/** Tres tarjetas en grid (1 columna en móvil, 3 desde md). La tarjeta destacada cambia de fondo y de forma. */
export default function Modelos() {
  return (
    <Seccion
      id="modelos"
      antetitulo="Modelos"
      titulo="Tres tamaños, el mismo barro"
      entradilla="Todos están torneados a mano y cocidos en horno de leña. Ninguno sale igual que otro."
    >
      <ul className="grid gap-6 md:grid-cols-3 md:items-stretch">
        {MODELOS.map(({ nombre, precio, capacidad, para, detalles, destacado }) => (
          <li
            key={nombre}
            className={cn(
              'flex flex-col rounded-cantaro border-2 p-6 sm:p-8',
              destacado
                ? 'border-barro-600 bg-barro-600 text-cal shadow-barro dark:border-barro-300 dark:bg-barro-300 dark:text-noche-900'
                : 'border-barro-200 bg-cal dark:border-noche-700 dark:bg-noche-800',
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-extrabold">{nombre}</h3>
              {destacado && (
                <span className="rounded-full bg-cal px-3 py-1 text-xs font-bold tracking-wide text-barro-800 uppercase dark:bg-noche-900 dark:text-barro-200">
                  El más pedido
                </span>
              )}
            </div>
            <p
              className={cn(
                'mt-1',
                destacado ? 'text-barro-100 dark:text-noche-700' : 'text-barro-800 dark:text-barro-200',
              )}
            >
              {para}
            </p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl font-extrabold tabular-nums">{precio} €</span>
              <span
                className={
                  destacado ? 'text-barro-100 dark:text-noche-700' : 'text-barro-800 dark:text-barro-200'
                }
              >
                · {capacidad}
              </span>
            </p>
            <ul className="mt-6 flex flex-1 flex-col gap-2">
              {detalles.map((detalle) => (
                <li key={detalle} className="flex gap-2">
                  <span aria-hidden="true" className="font-bold">
                    ✓
                  </span>
                  {detalle}
                </li>
              ))}
            </ul>
            <Boton
              href="#reservar"
              variante={destacado ? 'agua' : 'secundario'}
              className="mt-8 w-full"
              aria-label={`Reservar el modelo ${nombre}`}
            >
              Reservar {nombre}
            </Boton>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
