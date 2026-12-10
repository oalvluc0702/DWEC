// Bloque 6 · Integrador: la portada del catálogo — apartados 11 y 12 de la UD7 (pensar en componentes).
// Junta lo de los bloques 1 a 5. Recibe los libros por props (así se puede probar con otros datos).
//
// ✍️ App({ libros }) →
//   <Pagina cabecera={<Cabecera />} pie={<PieDePagina />}>
//     <p className="resumen">6 libros · 4 disponibles</p>            ← contados de libros, no escritos a mano
//     Una <Estanteria nombre={género}> por cada GÉNERO distinto, en orden alfabético,
//       con una <TarjetaLibro> por cada libro de ese género (key: el isbn; la Estanteria, key: el género).
//   </Pagina>
//   Si libros está vacío: en vez de resumen y estanterías, <Aviso tipo="error">No hay libros en el catálogo.</Aviso>
//
// Los géneros distintos: [...new Set(libros.map((l) => l.genero))] y luego toSorted con localeCompare.
// ¡Sin cambiar el array libros que te pasan!
import { Cabecera, PieDePagina } from "../bloque1/jsx.jsx";
import { TarjetaLibro } from "../bloque2/props.jsx";
import { Aviso, Estanteria, Pagina } from "../bloque3/children.jsx";

export default function App({ libros }) {
  throw new Error("Sin hacer");
}
