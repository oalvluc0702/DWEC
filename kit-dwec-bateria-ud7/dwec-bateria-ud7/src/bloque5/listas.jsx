// Bloque 5 · Listas y key — apartado 9 de la UD7.
// Un array de datos → un array de JSX con map. Cada elemento, con una key ÚNICA y ESTABLE (el isbn, nunca el índice).
// Filtrar y ordenar ANTES de pintar, y sin cambiar el array original: sort() lo cambia; toSorted() o [...a].sort() no.
import { TarjetaLibro } from "../bloque2/props.jsx";

// 👀 Ejemplo resuelto: una lista de textos. Aquí el propio texto sirve de key porque no se repite.
export function ListaGeneros({ generos }) {
  return (
    <ul className="generos">
      {generos.map((g) => (
        <li key={g}>{g}</li>
      ))}
    </ul>
  );
}

// 🪜 ListaTitulos({ libros }) → <ol className="titulos"> con un <li> por libro con su título. key: el isbn.
export function ListaTitulos({ libros }) {
  throw new Error("Sin hacer");
}

// ✍️ Catalogo({ libros, soloDisponibles = false, orden = "titulo" }) →
//    <div className="catalogo"> con una <TarjetaLibro> (bloque 2) por libro, key el isbn:
//      · soloDisponibles → solo los que tienen disponible: true
//      · orden "titulo"  → por título (a.titulo.localeCompare(b.titulo))
//        orden "anio"    → del más NUEVO al más antiguo
//    ¡Sin cambiar el array que te pasan! (el comprobador lo mira)
export function Catalogo({ libros, soloDisponibles = false, orden = "titulo" }) {
  throw new Error("Sin hacer");
}

// ✍️ TablaLibros({ libros }) → una tabla:
//    <table className="tabla-libros">
//      <thead><tr><th>Título</th><th>Autor</th><th>Páginas</th></tr></thead>
//      <tbody> una <tr key={isbn}> por libro, con tres <td> </tbody>
//      <tfoot><tr><td colSpan={2}>Total</td><td>{suma de páginas}</td></tr></tfoot>
//    </table>
//    Si libros está vacío, en lugar de la tabla: <p>No hay libros.</p>
export function TablaLibros({ libros }) {
  throw new Error("Sin hacer");
}
