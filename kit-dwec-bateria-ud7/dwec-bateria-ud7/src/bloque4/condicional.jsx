// Bloque 4 · Renderizado condicional — apartado 8 de la UD7.
// Tres formas: un if con return antes (casos distintos), el ternario  a ? <X/> : <Y/>  y  cond && <X/>.
// La trampa de &&: si la condición es el NÚMERO 0, React pinta «0». null, undefined, true y false no pintan nada.
import { NOVEDAD_DESDE } from "../datos.js";

// 👀 Ejemplo resuelto: disponible o prestado, con un ternario.
export function Disponibilidad({ disponible }) {
  return disponible ? <span className="ok">Disponible</span> : <span className="no">Prestado</span>;
}

// 🪜 Novedad({ anio }) → <span className="novedad">Novedad</span> si el año es NOVEDAD_DESDE o posterior; si no, nada.
export function Novedad({ anio }) {
  throw new Error("Sin hacer");
}

// ✍️ EstadoCarga({ cargando, error, libros }) → el primer caso que se cumpla, en este orden:
//    cargando             → <p>Cargando…</p>
//    error (un texto)     → <p role="alert">Error: {error}</p>
//    libros está vacío    → <p>No hay libros.</p>
//    si no                → <p>3 libros</p>   (o «1 libro», en singular)
//    Con if y return, uno detrás de otro: es más claro que ternarios anidados.
export function EstadoCarga({ cargando, error, libros }) {
  throw new Error("Sin hacer");
}

// ✍️ Reservas({ n }) → <p className="reservas">2 reservas</p>  (o «1 reserva») …y si n es 0, NADA: ni el <p> ni un «0».
export function Reservas({ n }) {
  throw new Error("Sin hacer");
}
