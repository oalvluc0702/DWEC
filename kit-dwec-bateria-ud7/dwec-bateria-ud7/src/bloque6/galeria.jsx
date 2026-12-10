// Lo que enseña la página (docker compose up) en el bloque 6. No hace falta tocarlo.
import { LIBROS } from "../datos.js";
import App from "./App.jsx";
export const TITULO = "Integrador: la portada";
export default [
  { titulo: "✍️ <App libros={LIBROS} />", ver: () => <App libros={LIBROS} /> },
  { titulo: "✍️ <App libros={[]} />", ver: () => <App libros={[]} /> },
];
