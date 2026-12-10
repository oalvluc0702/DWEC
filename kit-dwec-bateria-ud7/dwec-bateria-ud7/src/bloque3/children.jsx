// Bloque 3 · children y composición — apartado 7 de la UD7.
// Lo que va ENTRE las etiquetas de un componente le llega en la prop children: <Caja>esto</Caja>.
// Así un componente hace de «marco» y no sabe qué lleva dentro.

// 👀 Ejemplo resuelto: una caja con título y lo que le metas dentro.
export function Caja({ titulo, children }) {
  return (
    <section className="caja">
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

// 🪜 Aviso({ tipo = "info", children }) → <div role="note" className="aviso aviso--info">…lo de dentro…</div>
export function Aviso({ tipo = "info", children }) {
  throw new Error("Sin hacer");
}

// ✍️ Estanteria({ nombre, children }) →
//    <section className="estanteria">
//      <h2>{nombre}</h2>
//      <div className="libros">…lo de dentro…</div>
//    </section>
//    Si no le meten nada dentro (children es undefined), en vez del <div> sale <p>Estantería vacía</p>.
export function Estanteria({ nombre, children }) {
  throw new Error("Sin hacer");
}

// ✍️ Pagina({ cabecera, pie, children }) → un marco con TRES huecos: dos props con JSX dentro y children.
//    <div className="pagina">
//      <header>{cabecera}</header>
//      <main>{children}</main>
//      <footer>{pie}</footer>
//    </div>
//    Si no le pasan pie, no sale el <footer> (ni vacío).
export function Pagina({ cabecera, pie, children }) {
  throw new Error("Sin hacer");
}
