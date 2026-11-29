import { useTema } from './hooks/useTema.js';
import Cabecera from './components/Cabecera.jsx';
import Hero from './components/Hero.jsx';
import ComoFunciona from './components/ComoFunciona.jsx';
import Modelos from './components/Modelos.jsx';
import Preguntas from './components/Preguntas.jsx';
import Reserva from './components/Reserva.jsx';
import Pie from './components/Pie.jsx';

export default function App() {
  const { oscuro, alternar } = useTema();
  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:rounded-full focus:bg-barro-600 focus:px-4 focus:py-2 focus:text-cal"
      >
        Saltar al contenido
      </a>
      <Cabecera oscuro={oscuro} onAlternarTema={alternar} />
      <main>
        <Hero />
        <ComoFunciona />
        <Modelos />
        <Preguntas />
        <Reserva />
      </main>
      <Pie />
    </>
  );
}
