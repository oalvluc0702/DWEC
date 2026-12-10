// Bloque 4 · Renderizado condicional
import { describe, test } from "vitest";
import { LIBROS } from "../src/datos.js";
import { predicciones as tus } from "../src/bloque4/predicciones.js";
import { Disponibilidad, EstadoCarga, Novedad, Reservas } from "../src/bloque4/condicional.jsx";
import { exige, montar, predicciones, texto, textoDe } from "./ayuda.jsx";

describe("Bloque 4 · Renderizado condicional", () => {
  test("4.1 · 🔮 &&, || y ??", () => {
    const libros = [];
    const prestado = false;
    const autor = "";
    const n = 0;
    predicciones("4.1", tus, {
      a: ['libros = []  ·  {libros.length && "Hay libros"}', textoDe(<p>{libros.length && "Hay libros"}</p>), "0 && … da 0, y React SÍ pinta el número 0: la trampa de &&", "¿qué devuelve 0 && algo? ¿Y pinta React el 0?"],
      b: ['prestado = false  ·  {prestado && "Prestado"}', textoDe(<p>{prestado && "Prestado"}</p>), "false && … da false, y false no se pinta", "¿se pinta false?"],
      c: ['autor = ""  ·  {autor || "Anónimo"}', textoDe(<p>{autor || "Anónimo"}</p>), '"" es falsy: || coge el de la derecha', '¿es "" verdadero o falso para ||?'],
      d: ['autor = ""  ·  {autor ?? "Anónimo"}', textoDe(<p>{autor ?? "Anónimo"}</p>), '?? solo cambia null y undefined: "" se queda (y no pinta nada)', "¿?? mira si es falsy o si es null/undefined?"],
      e: ["n = 0  ·  {n > 0 && `${n} reservas`}", textoDe(<p>{n > 0 && `${n} reservas`}</p>), "n > 0 es false (un booleano), no 0: no se pinta. Así se evita la trampa", "¿qué da 0 > 0?"],
    });
  });

  test("4.2 · 👀 Disponibilidad (ejemplo resuelto)", () => {
    const { c } = montar(<Disponibilidad disponible={false} />);
    exige(texto(c) === "Prestado", "El ejemplo no está: ¿lo has cambiado?");
  });

  test("4.3 · 🪜 Novedad solo desde NOVEDAD_DESDE", () => {
    const v = montar(<Novedad anio={2021} />);
    exige(v.c.querySelector("span.novedad") && texto(v.c) === "Novedad", 'Con anio={2021} tiene que salir <span className="novedad">Novedad</span>');
    v.unmount();
    const w = montar(<Novedad anio={2020} />);
    exige(texto(w.c) === "Novedad", "Con anio={2020} también (es «de este año o posterior»: >=)");
    w.unmount();
    const z = montar(<Novedad anio={1973} />);
    exige(z.c.innerHTML === "", `Con anio={1973} no tiene que salir nada, y sale «${z.c.innerHTML}»`);
  });

  test("4.4 · ✍️ EstadoCarga: cuatro casos en orden", () => {
    const casos = [
      [{ cargando: true, error: "x", libros: [] }, "Cargando…", "cargando va PRIMERO"],
      [{ cargando: false, error: "sin red", libros: LIBROS }, "Error: sin red", "con error, el error (aunque haya libros)"],
      [{ cargando: false, error: null, libros: [] }, "No hay libros.", "sin libros"],
      [{ cargando: false, error: null, libros: LIBROS }, "6 libros", "con libros, cuántos"],
      [{ cargando: false, error: null, libros: [LIBROS[0]] }, "1 libro", "con uno, en singular"],
    ];
    for (const [props, esperado, cual] of casos) {
      const v = montar(<EstadoCarga {...props} />);
      exige(texto(v.c) === esperado, `${cual}: sale «${texto(v.c)}» (tiene que ser «${esperado}»)`);
      if (props.error && !props.cargando) exige(v.c.querySelector('p[role="alert"]'), 'El error va en <p role="alert">');
      v.unmount();
    }
  });

  test("4.5 · ✍️ Reservas: sin «0» suelto", () => {
    const v = montar(<Reservas n={2} />);
    exige(texto(v.c.querySelector("p.reservas")) === "2 reservas", `Con n={2} sale «${texto(v.c)}»`);
    v.unmount();
    const u = montar(<Reservas n={1} />);
    exige(texto(u.c) === "1 reserva", `Con n={1} sale «${texto(u.c)}» (singular: «1 reserva»)`);
    u.unmount();
    const z = montar(<Reservas n={0} />);
    exige(z.c.innerHTML === "", z.c.textContent === "0" ? "Con n={0} sale un «0» suelto: es la trampa de n && …. Usa n > 0 && … o un if" : `Con n={0} no tiene que salir nada, y sale «${z.c.innerHTML}»`);
  });
});
