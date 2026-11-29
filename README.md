# Cántaro · Pixel Perfect

> «Utility-first o nada.»

Misión 5 de **Web Development I, the Client** (U-tad, 2026–2027).

Landing page de **Cántaro**, un producto inventado: un botijo de barro rediseñado para el
escritorio, que enfría el agua por evaporación sin enchufe. Está maquetada con **React 19 + Vite** y
**Tailwind CSS v4**, con diseño mobile-first, modo oscuro y un sistema de diseño propio en `@theme`.

Secciones: cabecera fija con menú móvil y botón de tema, portada con ilustración SVG, «Cómo
funciona» (tres pasos y cifras), modelos y precios, preguntas frecuentes y formulario de aviso de
lanzamiento.

## Cómo probarlo

Requisitos: Node.js 20.19+ o 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # versión de producción en /dist
npm run format    # ordena las clases con prettier-plugin-tailwindcss
```

Cosas que probar:

- DevTools → modo dispositivo con 360 px, 768 px y 1280 px de ancho.
- El botón ☾ / ☀ de la cabecera: cambia el tema, y la elección se recuerda al recargar.
- La primera vez, la página sigue el tema del sistema operativo.
- Recorrer la página con **Tab**: todo lo interactivo muestra un anillo de foco.
- Activar «reducir movimiento» en el sistema: la entrada de la portada y la gota del botijo dejan de
  animarse.

## Estructura

```
├── index.html               # Fuentes de Google y script que aplica el tema antes de pintar
├── vite.config.js           # Plugins de React y de Tailwind (@tailwindcss/vite)
├── .prettierrc              # prettier-plugin-tailwindcss apuntando a src/index.css
└── src/
    ├── index.css            # @import "tailwindcss", @custom-variant dark y @theme
    ├── main.jsx, App.jsx
    ├── lib/cn.js            # clsx + tailwind-merge (con los tokens propios registrados)
    ├── hooks/useTema.js     # Tema claro/oscuro con la clase .dark en <html>
    └── components/
        ├── Boton.jsx        # Variantes primario / secundario / agua
        ├── Contenedor.jsx, Seccion.jsx
        ├── Cabecera.jsx, Hero.jsx, Ilustracion.jsx
        ├── ComoFunciona.jsx, Modelos.jsx, Preguntas.jsx
        └── Reserva.jsx, Pie.jsx
```

No hay `tailwind.config.js`: toda la configuración está en `src/index.css`.

## Cómo cumple cada criterio

### Responsive (mobile-first)
- Las clases sin prefijo son las de móvil y se añaden `sm:`, `md:`, `lg:` y `xl:` hacia arriba.
  Comprobado a 360, 768 y 1280 px sin scroll horizontal.
- Puntos de corte elegidos según el contenido:
  - `sm:` (640 px): los botones de la portada y el formulario pasan de apilados a una fila.
  - `md:` (768 px): aparece la navegación completa y las tarjetas de pasos y modelos pasan a tres
    columnas.
  - `lg:` (1024 px): la portada se divide en texto e ilustración y las cifras pasan a cuatro
    columnas.
- La tipografía del título crece por tramos (`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl`).

### Sistema de diseño (`@theme`)
- **Colores propios**: rampa `barro` (50–900), `agua`, `cal` y `noche` para el modo oscuro.
  Generan `bg-barro-600`, `text-agua-700`, `dark:bg-noche-900`…
- **Tipografías**: `--font-display` (Bricolage Grotesque) y `--font-sans` (Atkinson Hyperlegible,
  pensada para la legibilidad), cargadas desde Google Fonts.
- **Espaciado con nombre**: `--spacing-gutter` (márgenes laterales) y `--spacing-seccion`
  (separación entre secciones, `py-seccion`). El resto usa la escala de 4 px de Tailwind.
- **Radio y sombra propios**: `rounded-cantaro` y `shadow-barro`, registrados también en
  tailwind-merge para que no choquen con los de serie.

### Flexbox y Grid
- **Flex** para lo que va en una línea: cabecera (logo, enlaces y botones con `justify-between`),
  grupos de botones, cada tarjeta de modelo por dentro (columna con el botón empujado al final con
  `flex-1`) y el pie.
- **Grid** para lo bidimensional: portada en dos columnas, tarjetas de pasos y de modelos, cifras
  en 2 → 4 columnas y el bloque de reserva.
- Sin posicionamiento absoluto para colocar contenido: solo `sticky` en la cabecera y el enlace
  «Saltar al contenido».

### Modo oscuro
- `@custom-variant dark (&:where(.dark, .dark *))`: el tema lo controla la clase `.dark` en
  `<html>`. Un script en `index.html` la pone antes de pintar (preferencia guardada o, si no hay,
  la del sistema) y `useTema` la cambia y la guarda.
- Cada color tiene su pareja `dark:`. Todos los pares de texto se han medido con la fórmula WCAG y
  superan **4.5:1** en ambos temas: el más justo es 4.88:1, el texto secundario de la tarjeta
  destacada en claro.

### Accesibilidad visual
- `focus-visible:ring-3` en todo lo interactivo, `min-h-11` / `size-11` (44 px) en botones,
  `sr-only` en los botones de icono, `aria-expanded` en el menú y `aria-pressed` en el tema.
- Las preguntas usan `<details>` nativo, accesible con teclado sin JavaScript.

### Bonus: animación registrada en `@theme`
`--animate-aparecer` y `--animate-gotear`, con sus `@keyframes` dentro de `@theme`, generan las
utilidades `animate-aparecer` (entrada de la portada) y `animate-gotear` (la gota del botijo).
Se aplican con `motion-safe:`, así que no se animan si el sistema pide reducir el movimiento.

## Uso de IA

Usé un asistente de IA. La IA generó el código de esta misión (componentes, `@theme`, estilos e
ilustración SVG) y este README, a partir del temario de la Unidad 5 (Tailwind CSS) y del
enunciado de la Misión 5.

Prompts relevantes:

- Le pasé el PDF de la Unidad 5 y una captura con el enunciado y la rúbrica de la Misión 5 y le
  pedí: *"haz esta tarea, como siempre siguiendo todas las indicaciones que te he ido dando"*. Es
  decir, el mismo proceso que en las misiones anteriores: proyecto por fases, commits por fases y
  README con criterios, uso de IA y autopsia.

Cómo se verificó:

- `npm run build` compila sin errores.
- Prueba automática en navegador (Playwright) a 360, 768 y 1280 px, en tema claro y oscuro: sin
  scroll horizontal, navegación oculta en móvil y visible desde `md:`, menú móvil, botón de tema
  (cambia la clase y la guarda) y formulario de aviso.
- Contraste de todos los pares de texto calculado con la fórmula de luminancia de WCAG.

Mi trabajo: pasar el temario y el enunciado, pedir que se siguiera el mismo proceso que en las
misiones anteriores, dejar abierto mi navegador para que la IA subiera el repositorio en commits
por fases, y revisar el código para poder defenderlo.

## Autopsia

1. **Modo oscuro con clase en `<html>`, no solo con la preferencia del sistema.** Con el `dark:`
   por defecto (`prefers-color-scheme`) no hacía falta JavaScript, pero el usuario no podría elegir
   tema en la página. Con `@custom-variant` y la clase `.dark` hay botón, y para no perder la
   preferencia del sistema el script de `index.html` la usa como valor inicial. El script va en el
   `<head>` y no en React porque, si esperara a que cargue React, la página se vería un instante en
   claro antes de pasar a oscuro.

2. **Componentes de React en lugar de `@apply` para reutilizar estilos.** Los botones podían ser
   una clase `.btn` con `@apply`, pero eso vuelve a las hojas de estilo paralelas que Tailwind
   evita. `Boton.jsx` guarda las variantes en un objeto, y `cn()` (clsx + tailwind-merge) permite
   pasar `className` sin conflictos. `@apply` solo aparece en `@layer base`, para los estilos de
   `body` y de los títulos, que no son un componente.

3. **Ilustración en SVG dentro del código en vez de una foto.** Una foto pesaría cientos de KB y no
   cambiaría de color en modo oscuro. El SVG se colorea con las mismas utilidades (`fill-barro-500`,
   `dark:fill-noche-700`), pesa casi nada y permite animar solo la gota con `animate-gotear`.

## Créditos

Producto, textos y precios inventados con fines educativos. Tipografías Bricolage Grotesque y
Atkinson Hyperlegible de Google Fonts.
