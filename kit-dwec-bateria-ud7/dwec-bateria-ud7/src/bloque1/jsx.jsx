// Bloque 1 · JSX y llaves — apartado 4 de la UD7.
// Las reglas de JSX: un solo elemento raíz (o <>…</>), className y htmlFor, todo cerrado (<img />), style con un objeto,
// y {llaves} para meter cualquier EXPRESIÓN de JavaScript.
import { CURSO, LIBROS } from "../datos.js";

// 👀 Ejemplo resuelto: la cabecera de la biblioteca. Fíjate en className y en las llaves.
export function Cabecera() {
  return (
    <header className="cabecera">
      <h1>Biblioteca del IES</h1>
      <p>Curso {CURSO}</p>
    </header>
  );
}

// 🪜 PieDePagina: un <footer className="pie"> con el texto  «© 2026/27 · 6 libros»
//    (el curso, de CURSO; el número, LIBROS.length: nada escrito a mano).
export function PieDePagina() {
  throw new Error("Sin hacer");
}

// ✍️ LibroDestacado: el PRIMER libro de LIBROS, así:
//    <article className="destacado">
//      <h2>Momo</h2>
//      <p>Michael Ende · 1973</p>
//      <img src="/portadas/111.jpg" alt="Portada de Momo" />      ← src y alt con el isbn y el título del libro
//    </article>
export function LibroDestacado() {
  throw new Error("Sin hacer");
}

// ✍️ Buscador: un formulario de búsqueda que todavía no hace nada:
//    <form role="search" className="buscador">
//      <label htmlFor="q">Buscar</label>                           ← htmlFor, no for
//      <input id="q" type="search" placeholder="Título o autor" />
//      <button type="submit" style={…}>🔍</button>                  ← con un style en línea: fondo #ea4335 y letra blanca
//    </form>
export function Buscador() {
  throw new Error("Sin hacer");
}
