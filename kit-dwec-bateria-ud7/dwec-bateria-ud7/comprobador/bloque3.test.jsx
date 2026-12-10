// Bloque 3 · children y composición
import { describe, test } from "vitest";
import { predicciones as tus } from "../src/bloque3/predicciones.js";
import { Aviso, Caja, Estanteria, Pagina } from "../src/bloque3/children.jsx";
import { exige, montar, predicciones, texto, textoDe } from "./ayuda.jsx";

describe("Bloque 3 · children y composición", () => {
  test("3.1 · 👀 Caja (ejemplo resuelto)", () => {
    const { c } = montar(<Caja titulo="T">dentro</Caja>);
    exige(texto(c.querySelector("section.caja")) === "Tdentro", "La Caja del ejemplo no está: ¿la has cambiado?");
  });

  test("3.2 · 🪜 Aviso con tipo y children", () => {
    const { c } = montar(<Aviso tipo="error"><b>Cerrado</b> por obras</Aviso>);
    const d = c.querySelector('div[role="note"]');
    exige(d, 'Falta <div role="note">');
    exige(d.className === "aviso aviso--error", `Con tipo="error" la clase es «${d.className}» (tiene que ser «aviso aviso--error»)`);
    exige(d.querySelector("b") && texto(d) === "Cerrado por obras", "Lo de dentro (children) no sale entero: {children}");
    const v = montar(<Aviso>hola</Aviso>);
    exige(v.c.querySelector("div").className === "aviso aviso--info", "Sin tipo, la clase tiene que ser «aviso aviso--info» (valor por defecto)");
  });

  test("3.3 · ✍️ Estanteria con libros… o vacía", () => {
    const { c } = montar(<Estanteria nombre="Fantasía"><p>Momo</p><p>El Principito</p></Estanteria>);
    const s = c.querySelector("section.estanteria");
    exige(s && texto(s.querySelector("h2")) === "Fantasía", 'Falta <section className="estanteria"> con <h2>{nombre}</h2>');
    exige(s.querySelectorAll("div.libros > p").length === 2, 'Lo de dentro tiene que ir en <div className="libros">');
    const v = montar(<Estanteria nombre="Poesía" />);
    const s2 = v.c.querySelector("section.estanteria");
    exige(!s2.querySelector("div.libros") && texto(s2).includes("Estantería vacía"), "Sin nada dentro tiene que salir <p>Estantería vacía</p> (y no el <div>): ¿children === undefined?");
  });

  test("3.4 · ✍️ Pagina con tres huecos (y sin pie)", () => {
    const { c } = montar(<Pagina cabecera={<h1>Biblioteca</h1>} pie={<small>IES</small>}><p>Contenido</p></Pagina>);
    const d = c.querySelector("div.pagina");
    exige(d, 'Falta <div className="pagina">');
    exige(d.querySelector("header h1") && d.querySelector("main p") && d.querySelector("footer small"), "Cada cosa en su sitio: {cabecera} en <header>, {children} en <main> y {pie} en <footer>");
    const v = montar(<Pagina cabecera="C">x</Pagina>);
    exige(!v.c.querySelector("footer"), "Sin pie no tiene que salir ningún <footer>: {pie && <footer>…</footer>}");
  });

  test("3.5 · 🔮 ¿Qué es children?", () => {
    predicciones("3.5", tus, {
      a: ['<Caja titulo="A" />', textoDe(<Caja titulo="A" />), "sin nada dentro, children es undefined y no pinta nada", "¿qué vale children si no hay nada entre las etiquetas?"],
      b: ['<Caja titulo="A">B</Caja>', textoDe(<Caja titulo="A">B</Caja>), "el título y luego children", "título + lo de dentro"],
      c: ['<Caja titulo="A"><Caja titulo="B">C</Caja></Caja>', textoDe(<Caja titulo="A"><Caja titulo="B">C</Caja></Caja>), "children puede ser otro componente: se anidan", "una caja dentro de otra"],
      d: ['<Caja titulo="A" children="X" />', textoDe(<Caja titulo="A" children="X" />), "children es una prop como otra: lo de entre etiquetas es solo otra forma de pasarla", "children es una prop más"],
    });
  });
});
