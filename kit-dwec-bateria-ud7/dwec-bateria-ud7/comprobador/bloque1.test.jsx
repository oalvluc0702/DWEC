// Bloque 1 · JSX y llaves
import { describe, test } from "vitest";
import { predicciones as tus } from "../src/bloque1/predicciones.js";
import { Buscador, Cabecera, LibroDestacado, PieDePagina } from "../src/bloque1/jsx.jsx";
import { AVISOS, exige, montar, predicciones, texto, textoDe } from "./ayuda.jsx";

// React 19 pinta class y for igual… pero avisa en la consola: en JSX son className y htmlFor
function sinAvisos(desde) {
  const nuevos = AVISOS.slice(desde);
  exige(!nuevos.some((a) => /Invalid DOM property `class`/.test(a)), "Has escrito class (React lo avisa en la consola, F12): en JSX es className");
  exige(!nuevos.some((a) => /Invalid DOM property `for`/.test(a)), "Has escrito for (React lo avisa en la consola, F12): en JSX es htmlFor");
}

describe("Bloque 1 · JSX y llaves", () => {
  test("1.1 · 🔮 ¿Qué texto sale?", () => {
    predicciones("1.1", tus, {
      a: ["<p>{2 + 3}</p>", textoDe(<p>{2 + 3}</p>), "dentro de las llaves va una EXPRESIÓN: se calcula y se pinta su resultado", "las llaves no son texto: se ejecuta lo de dentro"],
      b: ['<p>{"2" + 3}</p>', textoDe(<p>{"2" + 3}</p>), "texto + número = texto: JavaScript los pega, no los suma", "¿qué hace + con un texto y un número?"],
      c: ["<p>{true}</p>", textoDe(<p>{true}</p>), "true, false, null y undefined no pintan nada: por eso funciona cond && <X/>", "React no pinta los booleanos"],
      d: ['<p>{["Momo", "Dune"]}</p>', textoDe(<p>{["Momo", "Dune"]}</p>), "un array se pinta elemento a elemento, sin comas: es lo que hace map con las listas", "¿pone comas React entre los elementos?"],
      e: ['<p>{"<b>hola</b>"}</p>', textoDe(<p>{"<b>hola</b>"}</p>), "JSX escapa el texto: sale tal cual, con los < y >, sin crear un <b> (por eso JSX te protege del XSS)", "¿crea React un <b> a partir de un texto?"],
    });
  });

  test("1.2 · 👀 Cabecera (ejemplo resuelto)", () => {
    const { c } = montar(<Cabecera />);
    exige(c.querySelector("header.cabecera h1"), "La cabecera del ejemplo no está: ¿la has cambiado?");
  });

  test("1.3 · 🪜 PieDePagina con CURSO y LIBROS.length", () => {
    const n = AVISOS.length;
    const { c } = montar(<PieDePagina />);
    sinAvisos(n);
    const f = c.querySelector("footer");
    exige(f, "No hay <footer>");
    exige(f.classList.contains("pie"), `El <footer> tiene class="${f.className}": en JSX es className="pie"`);
    exige(texto(f) === "© 2026/27 · 6 libros", `El pie dice «${texto(f)}» (tiene que ser «© 2026/27 · 6 libros», con {CURSO} y {LIBROS.length})`);
  });

  test("1.4 · ✍️ LibroDestacado: el primer libro, con su imagen", () => {
    const n = AVISOS.length;
    const { c } = montar(<LibroDestacado />);
    sinAvisos(n);
    const a = c.querySelector("article.destacado");
    exige(a, 'Falta <article className="destacado">');
    exige(texto(a.querySelector("h2")) === "Momo", `El <h2> dice «${texto(a.querySelector("h2"))}»`);
    exige(texto(a.querySelector("p")) === "Michael Ende · 1973", `El <p> dice «${texto(a.querySelector("p"))}» (tiene que ser «Michael Ende · 1973»)`);
    const img = a.querySelector("img");
    exige(img, "Falta la <img />");
    exige(img.getAttribute("src") === "/portadas/111.jpg", `El src es «${img.getAttribute("src")}»: con el isbn, src={\`/portadas/\${…}.jpg\`}`);
    exige(img.getAttribute("alt") === "Portada de Momo", `El alt es «${img.getAttribute("alt")}» (tiene que ser «Portada de Momo»)`);
  });

  test("1.5 · ✍️ Buscador: htmlFor y un style con objeto", () => {
    const n = AVISOS.length;
    const { c } = montar(<Buscador />);
    sinAvisos(n);
    const f = c.querySelector('form[role="search"]');
    exige(f, 'Falta <form role="search">');
    const l = f.querySelector("label");
    exige(l && l.getAttribute("for") === "q", 'El <label> necesita htmlFor="q"');
    const i = f.querySelector("input#q");
    exige(i && i.type === "search" && i.placeholder === "Título o autor", 'Falta <input id="q" type="search" placeholder="Título o autor" />');
    const b = f.querySelector('button[type="submit"]');
    exige(b, 'Falta <button type="submit">');
    const fondo = b.style.backgroundColor.replace(/\s/g, "");
    exige(["#ea4335", "rgb(234,67,53)"].includes(fondo) && ["white", "#fff", "#ffffff", "rgb(255,255,255)"].includes(b.style.color.replace(/\s/g, "")),
      `El botón tiene fondo «${b.style.backgroundColor}» y letra «${b.style.color}»: style={{ backgroundColor: "#ea4335", color: "white" }} (dos llaves: las de JSX y las del objeto)`);
  });
});
