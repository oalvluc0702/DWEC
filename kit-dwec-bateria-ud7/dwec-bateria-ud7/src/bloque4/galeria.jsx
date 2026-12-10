// Lo que enseña la página (docker compose up) en el bloque 4. No hace falta tocarlo.
import { LIBROS } from "../datos.js";
import { Disponibilidad, EstadoCarga, Novedad, Reservas } from "./condicional.jsx";
export const TITULO = "Renderizado condicional";
export default [
  { titulo: "👀 <Disponibilidad disponible={true|false} />", ver: () => (<><Disponibilidad disponible /> · <Disponibilidad disponible={false} /></>) },
  { titulo: "🪜 <Novedad anio={2021} /> · {1973}", ver: () => (<>[<Novedad anio={2021} />] · [<Novedad anio={1973} />]</>) },
  { titulo: "✍️ <EstadoCarga … /> en sus cuatro casos", ver: () => (<>
    <EstadoCarga cargando libros={[]} /><EstadoCarga error="sin red" libros={[]} /><EstadoCarga libros={[]} /><EstadoCarga libros={LIBROS} />
  </>) },
  { titulo: "✍️ <Reservas n={2} /> · {1} · {0}", ver: () => (<>[<Reservas n={2} />] [<Reservas n={1} />] [<Reservas n={0} />]</>) },
];
