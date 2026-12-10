// Bloque 2 · Componentes y props
import { describe, test } from "vitest";
import { LIBROS } from "../src/datos.js";
import { predicciones as tus } from "../src/bloque2/predicciones.js";
import { Autor, Etiqueta, TarjetaLibro, Valoracion } from "../src/bloque2/props.jsx";
import { exige, montar, predicciones, texto, textoDe } from "./ayuda.jsx";

function Pag({ n = 3 }) {
  return <p>{n}</p>;
}

describe("Bloque 2 · Componentes y props", () => {
  test("2.1 · 🔮 Valores por defecto", () => {
    predicciones("2.1", tus, {
      a: ["<Pag />", textoDe(<Pag />), "sin la prop, n es undefined y se usa el valor por defecto", "¿qué vale n si no se la pasas?"],
      b: ["<Pag n={0} />", textoDe(<Pag n={0} />), "0 es un valor: el defecto solo se usa con undefined", "¿cuándo se usa el valor por defecto?"],
      c: ["<Pag n={undefined} />", textoDe(<Pag n={undefined} />), "pasar undefined es como no pasarla: se usa el defecto", "es lo mismo que no pasarla"],
      d: ["<Pag n={null} />", textoDe(<Pag n={null} />), "null NO es undefined: no se usa el defecto, y null no pinta nada", "¿null activa el valor por defecto?"],
      e: ['<Pag n="7" /> y <Pag n={7} />', textoDe(<Pag n="7" />) === textoDe(<Pag n={7} />), 'en pantalla los dos dan «7»; pero n vale "7" (texto) en uno y 7 (número) en el otro: n + 1 daría "71" y 8', "piensa en lo que se VE"],
    });
  });

  test("2.2 · 👀 Etiqueta (ejemplo resuelto)", () => {
    const { c } = montar(<Etiqueta texto="Fantasía" />);
    exige(c.querySelector("span.etiqueta.etiqueta--gris"), "La Etiqueta del ejemplo no está: ¿la has cambiado?");
  });

  test("2.3 · 🪜 Autor({ nombre, anio })", () => {
    const { c } = montar(<Autor nombre="Octavia E. Butler" anio={1979} />);
    const p = c.querySelector("p.autor");
    exige(p, 'Falta <p className="autor">');
    exige(texto(p) === "Octavia E. Butler (1979)", `Dice «${texto(p)}» (tiene que ser «Octavia E. Butler (1979)»)`);
  });

  test("2.4 · ✍️ TarjetaLibro usa Autor y Etiqueta", () => {
    const { c } = montar(<TarjetaLibro libro={LIBROS[3]} />);
    const a = c.querySelector("article.tarjeta");
    exige(a, 'Falta <article className="tarjeta">');
    exige(texto(a.querySelector("h3")) === "Kindred", `El <h3> dice «${texto(a.querySelector("h3"))}»`);
    exige(texto(a.querySelector("p.autor")) === "Octavia E. Butler (1979)", "Falta el autor: <Autor nombre={libro.autor} anio={libro.anio} /> (¡el componente, no copiarlo!)");
    const e = a.querySelector("span.etiqueta");
    exige(e && texto(e) === "Ciencia ficción" && e.classList.contains("etiqueta--azul"), 'Falta <Etiqueta texto={libro.genero} color="azul" />');
    exige(texto(a.querySelector("p.paginas")) === "264 págs.", `Las páginas dicen «${texto(a.querySelector("p.paginas"))}» (tiene que ser «264 págs.»)`);
  });

  test("2.5 · ✍️ Valoracion: llenas, vacías y sin pasarse", () => {
    const casos = [[{ estrellas: 3 }, "★★★☆☆", "3 de 5"], [{}, "☆☆☆☆☆", "0 de 5"], [{ estrellas: 7 }, "★★★★★", "5 de 5"], [{ estrellas: -2 }, "☆☆☆☆☆", "0 de 5"], [{ estrellas: 2, max: 3 }, "★★☆", "2 de 3"]];
    for (const [props, esperado, etiqueta] of casos) {
      const v = montar(<Valoracion {...props} />);
      const s = v.c.querySelector("span.valoracion");
      exige(s, 'Falta <span className="valoracion">');
      const pr = JSON.stringify(props).replace(/"/g, "");
      exige(texto(s) === esperado, `Con ${pr} sale «${texto(s)}» (tiene que ser ${esperado})`);
      exige(s.getAttribute("aria-label") === etiqueta, `Con ${pr}, aria-label es «${s.getAttribute("aria-label")}» (tiene que ser «${etiqueta}»)`);
      v.unmount();
    }
  });
});
