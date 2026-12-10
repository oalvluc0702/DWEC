// Bloque 6 · Integrador: la portada del catálogo
import { describe, test } from "vitest";
import { LIBROS } from "../src/datos.js";
import App from "../src/bloque6/App.jsx";
import { AVISOS, exige, montar, texto } from "./ayuda.jsx";

const estanterias = (c) => [...c.querySelectorAll("section.estanteria")];

describe("Bloque 6 · Integrador: la portada", () => {
  test("6.1 · ✍️ Una Estanteria por género, en orden alfabético", () => {
    const { c } = montar(<App libros={LIBROS} />);
    exige(c.querySelector("div.pagina header .cabecera") && c.querySelector("div.pagina footer .pie"), "Falta el marco: <Pagina cabecera={<Cabecera />} pie={<PieDePagina />}>");
    const nombres = estanterias(c).map((s) => texto(s.querySelector("h2")));
    exige(JSON.stringify(nombres) === '["Ciencia ficción","Fantasía","Misterio"]', `Las estanterías son ${JSON.stringify(nombres)} (tienen que ser los 3 géneros, sin repetir y en orden)`);
  });

  test("6.2 · ✍️ Cada libro, en la estantería de su género", () => {
    const { c } = montar(<App libros={LIBROS} />);
    const porGenero = Object.fromEntries(estanterias(c).map((s) => [texto(s.querySelector("h2")), [...s.querySelectorAll("article.tarjeta h3")].map(texto)]));
    exige(JSON.stringify(porGenero["Ciencia ficción"]) === '["Dune","Kindred","Klara y el Sol"]', `En «Ciencia ficción» están ${JSON.stringify(porGenero["Ciencia ficción"])}: filtra los libros de ESE género`);
    exige(JSON.stringify(porGenero["Fantasía"]) === '["Momo","El Principito"]', `En «Fantasía» están ${JSON.stringify(porGenero["Fantasía"])}`);
    exige(c.querySelectorAll("article.tarjeta").length === 6, "Tienen que salir las 6 tarjetas (con <TarjetaLibro>)");
  });

  test("6.3 · ✍️ El resumen, contado", () => {
    const { c, rerender } = montar(<App libros={LIBROS} />);
    exige(texto(c.querySelector("p.resumen")) === "6 libros · 4 disponibles", `El resumen dice «${texto(c.querySelector("p.resumen"))}»`);
    rerender(<App libros={LIBROS.slice(0, 2)} />);
    exige(texto(c.querySelector("p.resumen")) === "2 libros · 1 disponibles", `Con 2 libros, el resumen dice «${texto(c.querySelector("p.resumen"))}»: cuéntalos de libros, no los escribas a mano`);
  });

  test("6.4 · ✍️ Sin libros: el aviso y nada más", () => {
    const { c } = montar(<App libros={[]} />);
    const a = c.querySelector('main div[role="note"]');
    exige(a && texto(a) === "No hay libros en el catálogo." && a.classList.contains("aviso--error"), 'Sin libros tiene que salir <Aviso tipo="error">No hay libros en el catálogo.</Aviso>');
    exige(!c.querySelector("p.resumen") && estanterias(c).length === 0, "Sin libros no tiene que salir ni el resumen ni ninguna estantería");
  });

  test("6.5 · ✍️ Sin cambiar LIBROS y sin avisos de key", () => {
    const antes = LIBROS.map((l) => l.isbn).join();
    montar(<App libros={LIBROS} />);
    exige(LIBROS.map((l) => l.isbn).join() === antes, "¡Has cambiado el orden de LIBROS! Ordena una copia (toSorted)");
    exige(!AVISOS.some((a) => /unique "key"/.test(a)), 'React avisa de que falta una key (en este bloque): las Estanteria (key={género}) y las TarjetaLibro (key={isbn})');
  });
});
