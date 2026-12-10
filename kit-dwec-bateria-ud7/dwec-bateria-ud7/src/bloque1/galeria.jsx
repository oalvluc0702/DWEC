// Lo que enseña la página (docker compose up) en el bloque 1. No hace falta tocarlo.
import { Buscador, Cabecera, LibroDestacado, PieDePagina } from "./jsx.jsx";
export const TITULO = "JSX y llaves";
export default [
  { titulo: "👀 <Cabecera />", ver: () => <Cabecera /> },
  { titulo: "🪜 <PieDePagina />", ver: () => <PieDePagina /> },
  { titulo: "✍️ <LibroDestacado />", nota: "La imagen no existe: verás el texto del alt. Míralo con F12 → Elements.", ver: () => <LibroDestacado /> },
  { titulo: "✍️ <Buscador />", nota: "Pulsa en «Buscar»: si htmlFor está bien, el cursor salta al cuadro.", ver: () => <Buscador /> },
];
