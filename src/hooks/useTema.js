import { useEffect, useState } from 'react';

/** Tema claro/oscuro: arranca con lo que ya puso index.html y guarda la elección. */
export function useTema() {
  const [oscuro, setOscuro] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', oscuro);
    try {
      localStorage.setItem('tema', oscuro ? 'oscuro' : 'claro');
    } catch {
      // Sin almacenamiento (modo privado): el tema funciona igual, solo que no se recuerda.
    }
  }, [oscuro]);

  return { oscuro, alternar: () => setOscuro((actual) => !actual) };
}
