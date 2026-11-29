import Seccion from './Seccion.jsx';

const PASOS = [
  {
    titulo: 'Lo llenas',
    texto:
      'El barro sin esmaltar de La Rambla (Córdoba) tiene miles de poros que dejan pasar un poco de agua hacia fuera.',
  },
  {
    titulo: 'Suda',
    texto:
      'Esa agua llega a la superficie y se evapora. Para evaporarse necesita calor, y se lo roba al agua de dentro.',
  },
  {
    titulo: 'Bebes fresco',
    texto:
      'Cuanto más seco y caluroso es el aire, más enfría: en pleno agosto el agua sale hasta 12 °C más fresca.',
  },
];

const DATOS = [
  { valor: '−12 °C', etiqueta: 'frente al ambiente, con aire seco' },
  { valor: '1,8 L', etiqueta: 'de capacidad en el modelo Escritorio' },
  { valor: '0 W', etiqueta: 'de consumo: no tiene ni un cable' },
  { valor: '48 h', etiqueta: 'de cocción a 980 °C en horno de leña' },
];

/** Los pasos son una secuencia real, por eso van numerados. Grid de 1 → 3 columnas. */
export default function ComoFunciona() {
  return (
    <Seccion
      id="como-funciona"
      antetitulo="Cómo funciona"
      titulo="Física de 4.000 años, sin una sola pila"
      entradilla="Un botijo es un aire acondicionado diminuto que funciona por evaporación. Cántaro mantiene el principio y cambia todo lo demás."
      className="bg-barro-50 dark:bg-noche-800"
    >
      <ol className="grid gap-6 md:grid-cols-3">
        {PASOS.map(({ titulo, texto }, i) => (
          <li
            key={titulo}
            className="rounded-cantaro bg-cal p-6 shadow-barro dark:bg-noche-900 dark:shadow-none"
          >
            <span className="grid size-11 place-items-center rounded-full bg-agua-700 font-display text-lg font-extrabold text-cal dark:bg-agua-300 dark:text-noche-900">
              {i + 1}
            </span>
            <h3 className="mt-4 text-2xl font-extrabold">{titulo}</h3>
            <p className="mt-2 text-barro-800 dark:text-barro-200">{texto}</p>
          </li>
        ))}
      </ol>

      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-barro-200 pt-10 lg:grid-cols-4 dark:border-noche-700">
        {DATOS.map(({ valor, etiqueta }) => (
          <div key={valor} className="flex flex-col-reverse justify-end gap-1">
            <dt className="text-barro-800 dark:text-barro-200">{etiqueta}</dt>
            <dd className="font-display text-4xl font-extrabold text-barro-700 tabular-nums sm:text-5xl dark:text-barro-300">
              {valor}
            </dd>
          </div>
        ))}
      </dl>
    </Seccion>
  );
}
