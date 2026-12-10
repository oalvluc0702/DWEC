// Lo que enseña la página (docker compose up) en el bloque 3. No hace falta tocarlo.
import { Aviso, Caja, Estanteria, Pagina } from "./children.jsx";
export const TITULO = "children y composición";
export default [
  { titulo: "👀 <Caja titulo=…>…</Caja>", ver: () => <Caja titulo="Normas"><p>Máximo 3 libros por persona.</p></Caja> },
  { titulo: '🪜 <Aviso tipo="error">…</Aviso>', ver: () => <Aviso tipo="error">La biblioteca cierra a las 14:30.</Aviso> },
  { titulo: "✍️ <Estanteria> con y sin nada dentro", ver: () => (<>
    <Estanteria nombre="Fantasía"><p>Momo</p><p>El Principito</p></Estanteria>
    <Estanteria nombre="Poesía" />
  </>) },
  { titulo: "✍️ <Pagina cabecera={…} pie={…}>…</Pagina>", ver: () => <Pagina cabecera={<b>Cabecera</b>} pie="Pie">Contenido</Pagina> },
];
