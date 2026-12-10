// Bloque 5 · Listas y key
import { describe, test } from "vitest";
import { LIBROS } from "../src/datos.js";
import { predicciones as tus } from "../src/bloque5/predicciones.js";
import { Catalogo, ListaGeneros, ListaTitulos, TablaLibros } from "../src/bloque5/listas.jsx";
import { AVISOS, avisoDe, exige, montar, predicciones, texto } from "./ayuda.jsx";

const titulos = (c, sel) => [...c.querySelectorAll(sel)].map((e) => texto(e));

describe("Bloque 5 · Listas y key", () => {
  test("5.1 · 🔮 filter, map y ordenar", () => {
    const a1 = [3, 1, 2];
    a1.toSorted();
    const a2 = [3, 1, 2];
    a2.sort();
    predicciones("5.1", tus, {
      a: ["LIBROS.filter((l) => l.disponible).length", LIBROS.filter((l) => l.disponible).length, "filter se queda con los que cumplen; length los cuenta", "cuenta los disponible: true de datos.js"],
      b: ["LIBROS.map((l) => l.anio).toSorted((x, y) => x - y)[0]", LIBROS.map((l) => l.anio).toSorted((x, y) => x - y)[0], "map saca los años; ordenados de menor a mayor, el primero es el más antiguo", "¿cuál es el libro más antiguo?"],
      c: ["LIBROS.toSorted((x, y) => x.paginas - y.paginas)[0].titulo", LIBROS.toSorted((x, y) => x.paginas - y.paginas)[0].titulo, "de menos a más páginas: el primero es el más corto", "¿cuál tiene menos páginas?"],
      d: ["const a = [3, 1, 2]; a.toSorted(); a[0]", a1[0], "toSorted devuelve una copia ordenada: a no cambia", "¿cambia toSorted el array original?"],
      e: ["const a = [3, 1, 2]; a.sort(); a[0]", a2[0], "sort ordena EL MISMO array (lo cambia): por eso no se usa sort con props ni con estado", "¿cambia sort el array original?"],
    });
  });

  test("5.2 · 👀 ListaGeneros (ejemplo resuelto)", () => {
    const { c } = montar(<ListaGeneros generos={["A", "B"]} />);
    exige(c.querySelectorAll("ul.generos li").length === 2, "El ejemplo no está: ¿lo has cambiado?");
  });

  test("5.3 · 🪜 ListaTitulos con key", () => {
    const antes = AVISOS.length;
    const { c } = montar(<ListaTitulos libros={LIBROS} />);
    exige(c.querySelector("ol.titulos"), 'Falta <ol className="titulos">');
    exige(JSON.stringify(titulos(c, "ol.titulos li")) === JSON.stringify(LIBROS.map((l) => l.titulo)), `Salen ${JSON.stringify(titulos(c, "li"))}: un <li> por libro con su título`);
    exige(!AVISOS.slice(antes).some((a) => /unique "key"/.test(a)), 'React avisa: «Each child in a list should have a unique "key" prop». <li key={l.isbn}>');
  });

  test("5.4 · ✍️ Catalogo: filtrar y ordenar sin cambiar el original", () => {
    const copia = LIBROS.map((l) => l.isbn).join();
    const { c, rerender } = montar(<Catalogo libros={LIBROS} />);
    exige(c.querySelector("div.catalogo"), 'Falta <div className="catalogo">');
    exige(c.querySelectorAll("article.tarjeta").length === 6, `Hay ${c.querySelectorAll("article.tarjeta").length} <TarjetaLibro> (tienen que ser 6)`);
    const porTitulo = ["Dune", "El Principito", "Kindred", "Klara y el Sol", "La sombra del viento", "Momo"];
    exige(JSON.stringify(titulos(c, "article h3")) === JSON.stringify(porTitulo), `Por título sale ${JSON.stringify(titulos(c, "article h3"))}`);
    rerender(<Catalogo libros={LIBROS} soloDisponibles orden="anio" />);
    const esperados = ["Klara y el Sol", "Kindred", "Momo", "El Principito"];
    exige(JSON.stringify(titulos(c, "article h3")) === JSON.stringify(esperados), `Con soloDisponibles y orden="anio" sale ${JSON.stringify(titulos(c, "article h3"))} (tiene que ser ${JSON.stringify(esperados)})`);
    exige(LIBROS.map((l) => l.isbn).join() === copia, "¡Has cambiado el array LIBROS! sort() ordena el original: usa toSorted() o [...libros].sort()");
    exige(!avisoDe(/unique "key"/), 'Falta la key en las tarjetas: <TarjetaLibro key={l.isbn} … />');
  });

  test("5.5 · ✍️ TablaLibros con total… o vacía", () => {
    const libros = LIBROS.slice(0, 3);
    const { c } = montar(<TablaLibros libros={libros} />);
    const t = c.querySelector("table.tabla-libros");
    exige(t, 'Falta <table className="tabla-libros">');
    exige(JSON.stringify(titulos(t, "thead th")) === '["Título","Autor","Páginas"]', "La cabecera: <thead><tr><th>Título</th><th>Autor</th><th>Páginas</th></tr></thead>");
    exige(t.querySelectorAll("tbody tr").length === 3, `Hay ${t.querySelectorAll("tbody tr").length} filas en <tbody> (tienen que ser 3)`);
    exige(texto(t.querySelector("tbody tr")) === "MomoMichael Ende300", `La primera fila dice «${texto(t.querySelector("tbody tr"))}»: tres <td> (título, autor, páginas)`);
    const pie = t.querySelector("tfoot tr");
    exige(pie && pie.lastElementChild && texto(pie.lastElementChild) === "996", `El total de páginas sale «${texto(pie?.lastElementChild)}» (300 + 600 + 96 = 996, con reduce)`);
    exige(pie.firstElementChild.getAttribute("colspan") === "2", "La celda «Total» ocupa dos columnas: colSpan={2}");
    const v = montar(<TablaLibros libros={[]} />);
    exige(!v.c.querySelector("table") && texto(v.c) === "No hay libros.", "Con libros vacío: <p>No hay libros.</p> y ninguna tabla");
  });
});
