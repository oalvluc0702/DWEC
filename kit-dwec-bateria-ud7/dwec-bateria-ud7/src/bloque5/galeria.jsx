// Lo que enseña la página (docker compose up) en el bloque 5. No hace falta tocarlo.
import { LIBROS } from "../datos.js";
import { Catalogo, ListaGeneros, ListaTitulos, TablaLibros } from "./listas.jsx";
export const TITULO = "Listas y key";
export default [
  { titulo: "👀 <ListaGeneros generos={…} />", ver: () => <ListaGeneros generos={["Fantasía", "Ciencia ficción", "Misterio"]} /> },
  { titulo: "🪜 <ListaTitulos libros={LIBROS} />", nota: "F12 → Console: si falta la key, React avisa en rojo.", ver: () => <ListaTitulos libros={LIBROS} /> },
  { titulo: '✍️ <Catalogo libros={LIBROS} soloDisponibles orden="anio" />', ver: () => <Catalogo libros={LIBROS} soloDisponibles orden="anio" /> },
  { titulo: "✍️ <TablaLibros libros={LIBROS} /> · y con []", ver: () => (<><TablaLibros libros={LIBROS} /><TablaLibros libros={[]} /></>) },
];
