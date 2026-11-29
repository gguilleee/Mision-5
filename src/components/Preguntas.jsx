import Seccion from './Seccion.jsx';

const PREGUNTAS = [
  {
    pregunta: '¿Por qué la superficie está húmeda?',
    respuesta:
      'Es justo lo que lo hace funcionar: el agua que suda por los poros es la que se evapora y enfría el resto. Por eso lleva una base de corcho que recoge esa humedad.',
  },
  {
    pregunta: '¿Enfría igual en un sitio húmedo?',
    respuesta:
      'Menos. Con aire muy húmedo el agua se evapora despacio. Donde mejor rinde es en interiores secos y en verano de interior peninsular.',
  },
  {
    pregunta: '¿El agua coge sabor a barro?',
    respuesta:
      'Los primeros días puede notarse un poco. Recomendamos curarlo antes de usarlo: llénalo con agua y una cucharada de anís o de sal, déjalo un día y aclara.',
  },
  {
    pregunta: '¿Cómo se limpia?',
    respuesta:
      'Solo con agua y un cepillo de botella. Nada de lavavajillas ni jabón: el barro poroso absorbe el olor.',
  },
];

/** Acordeón nativo con <details>: accesible con teclado sin una línea de JavaScript. */
export default function Preguntas() {
  return (
    <Seccion
      id="preguntas"
      antetitulo="Preguntas"
      titulo="Lo que todo el mundo pregunta al verlo"
      className="bg-barro-50 dark:bg-noche-800"
    >
      <div className="flex max-w-3xl flex-col gap-3">
        {PREGUNTAS.map(({ pregunta, respuesta }) => (
          <details
            key={pregunta}
            className="group rounded-2xl border-2 border-barro-200 bg-cal px-5 open:border-barro-600 dark:border-noche-700 dark:bg-noche-900 dark:open:border-barro-300"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold focus-visible:ring-3 focus-visible:ring-agua-500 focus-visible:outline-hidden dark:focus-visible:ring-agua-300 [&::-webkit-details-marker]:hidden">
              {pregunta}
              <span
                aria-hidden="true"
                className="text-2xl text-barro-600 transition-transform group-open:rotate-45 dark:text-barro-300"
              >
                +
              </span>
            </summary>
            <p className="pb-5 text-barro-800 dark:text-barro-200">{respuesta}</p>
          </details>
        ))}
      </div>
    </Seccion>
  );
}
