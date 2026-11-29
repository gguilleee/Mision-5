import { useState } from 'react';
import Contenedor from './Contenedor.jsx';
import Boton from './Boton.jsx';
import { cn } from '../lib/cn.js';

const ENLACES = [
  { href: '#como-funciona', texto: 'Cómo funciona' },
  { href: '#modelos', texto: 'Modelos' },
  { href: '#preguntas', texto: 'Preguntas' },
];

const anilloFoco =
  'focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-agua-500 dark:focus-visible:ring-agua-300';

function BotonTema({ oscuro, onAlternar }) {
  return (
    <button
      type="button"
      onClick={onAlternar}
      aria-pressed={oscuro}
      className={cn(
        'grid size-11 cursor-pointer place-items-center rounded-full border-2 border-barro-200 text-xl transition hover:bg-barro-100 dark:border-noche-700 dark:hover:bg-noche-700',
        anilloFoco,
      )}
    >
      <span aria-hidden="true">{oscuro ? '☀' : '☾'}</span>
      <span className="sr-only">{oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}</span>
    </button>
  );
}

/** Barra fija: logo a la izquierda (flex), enlaces en escritorio y menú desplegable en móvil. */
export default function Cabecera({ oscuro, onAlternarTema }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-barro-200/70 bg-cal/85 backdrop-blur dark:border-noche-700 dark:bg-noche-900/85">
      <Contenedor className="flex h-16 items-center justify-between gap-4">
        <a href="#inicio" className={cn('font-display text-2xl font-extrabold tracking-tight', anilloFoco)}>
          Cántaro<span className="text-agua-500">.</span>
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {ENLACES.map(({ href, texto }) => (
              <li key={href}>
                <a
                  href={href}
                  className={cn(
                    'font-bold text-barro-800 underline-offset-4 hover:underline dark:text-barro-200',
                    anilloFoco,
                  )}
                >
                  {texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <BotonTema oscuro={oscuro} onAlternar={onAlternarTema} />
          <Boton href="#reservar" className="hidden sm:inline-flex">
            Reservar
          </Boton>
          <button
            type="button"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            className={cn(
              'grid size-11 cursor-pointer place-items-center rounded-full text-2xl hover:bg-barro-100 md:hidden dark:hover:bg-noche-700',
              anilloFoco,
            )}
          >
            <span aria-hidden="true">{menuAbierto ? '✕' : '☰'}</span>
            <span className="sr-only">{menuAbierto ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </Contenedor>

      {menuAbierto && (
        <nav
          id="menu-movil"
          aria-label="Principal (móvil)"
          className="border-t border-barro-200 md:hidden dark:border-noche-700"
        >
          <ul className="flex flex-col px-gutter py-2">
            {[...ENLACES, { href: '#reservar', texto: 'Reservar' }].map(({ href, texto }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMenuAbierto(false)}
                  className={cn('block rounded-lg px-2 py-3 text-lg font-bold', anilloFoco)}
                >
                  {texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
