// Lo que enseña la página (docker compose up) en el bloque 2. No hace falta tocarlo.
import { LIBROS } from "../datos.js";
import { Autor, Etiqueta, TarjetaLibro, Valoracion } from "./props.jsx";
export const TITULO = "Componentes y props";
export default [
  { titulo: '👀 <Etiqueta texto="Fantasía" color="verde" />', ver: () => <Etiqueta texto="Fantasía" color="verde" /> },
  { titulo: '🪜 <Autor nombre="Michael Ende" anio={1973} />', ver: () => <Autor nombre="Michael Ende" anio={1973} /> },
  { titulo: "✍️ <TarjetaLibro libro={…} /> (los seis)", ver: () => LIBROS.map((l) => <TarjetaLibro key={l.isbn} libro={l} />) },
  { titulo: "✍️ <Valoracion estrellas={3} /> · {7} · {-2} · max={10}", ver: () => (<>
    <Valoracion estrellas={3} /> · <Valoracion estrellas={7} /> · <Valoracion estrellas={-2} /> · <Valoracion estrellas={4} max={10} />
  </>) },
];
