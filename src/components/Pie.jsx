import Contenedor from './Contenedor.jsx';

export default function Pie() {
  return (
    <footer className="border-t border-barro-200 py-10 dark:border-noche-700">
      <Contenedor className="flex flex-col gap-4 text-sm text-barro-800 sm:flex-row sm:items-center sm:justify-between dark:text-barro-200">
        <p>
          <span className="font-display text-lg font-extrabold text-barro-900 dark:text-barro-100">
            Cántaro
          </span>{' '}
          · Hecho a mano en La Rambla, Córdoba.
        </p>
        <p>Producto inventado para la Misión 5 de Web Development I · U-tad. No está a la venta.</p>
      </Contenedor>
    </footer>
  );
}
