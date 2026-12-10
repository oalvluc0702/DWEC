// ayuda.jsx — Utilidades de las pruebas. Puedes leerlas, pero no hace falta tocarlas.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { format, inspect } from "node:util";
import { cleanup, render } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// Todo lo que React escribe en console.error (avisos de key, de className…). React avisa UNA vez de cada cosa.
export const AVISOS = [];
console.error = (...a) => AVISOS.push(format(...a));
export const avisoDe = (patron) => AVISOS.find((a) => patron.test(a));

// Monta un componente. Si tu componente aún hace throw new Error("Sin hacer"), la prueba sale como ⏳ pendiente.
export function montar(jsx) {
  const v = render(jsx);
  return { c: v.container, ...v };
}

// Si la condición no se cumple, la prueba falla con ESTE mensaje (en español y sin la solución)
export function exige(condicion, mensaje) {
  if (!condicion) throw new Error(mensaje);
}

export const texto = (el) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();
export const muestra = (v) => inspect(v, { depth: 3, breakLength: Infinity, compact: true });

// El texto que sale al pintar un trozo de JSX (sin espacios de más)
export function textoDe(jsx) {
  const v = render(jsx);
  const t = v.container.textContent;
  v.unmount();
  return t;
}

// 🔮 Predicciones. casos = { clave: [expresión, valor real, porqué, pista] }; tus = lo de predicciones.js
// Con «comprobar N», el comprobador enseña el porqué de cada una.
export function predicciones(id, tus, casos) {
  const p = tus ?? {};
  const claves = Object.keys(casos);
  const igual = (a, b) => Object.is(a, b) || JSON.stringify(a) === JSON.stringify(b);
  const lineas = claves.map((k) => {
    const [expr, valor, porque, pista] = casos[k];
    if (p[k] === undefined) return `· ${k} · ${expr}  → (sin contestar)`;
    return igual(p[k], valor) ? `✔ ${k} · ${expr}  → ${muestra(valor)}: ${porque}` : `✘ ${k} · ${expr}  → no es ${muestra(p[k])}. Pista: ${pista}`;
  });
  if (process.env.PORQUES) writeFileSync(join(process.env.PORQUES, `${id}.json`), JSON.stringify({ [id]: lineas }));
  const sin = claves.filter((k) => p[k] === undefined);
  if (sin.length === claves.length) throw new Error("Sin hacer");
  exige(sin.length === 0, `Te faltan: ${sin.join(", ")}`);
  const mal = claves.filter((k) => !igual(p[k], casos[k][1]));
  exige(mal.length === 0, `${claves.length - mal.length}/${claves.length} bien. Revisa: ${mal.join(", ")} (con «npm run comprobar ${id.split(".")[0]}» ves la pista de cada una)`);
}
