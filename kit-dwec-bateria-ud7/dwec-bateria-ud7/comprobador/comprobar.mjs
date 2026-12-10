// comprobar.mjs — El comprobador de la batería. Lo lanza:  docker compose run --rm web npm run comprobar [bloque]
// Te dice qué llevas bien y qué te falta. NO te da la solución: te dice qué caso falla, qué ha salido y por dónde mirar.
//
//   npm run comprobar            → todos los bloques
//   npm run comprobar 2          → solo el bloque 2: una 💡 en cada ejercicio y el porqué de cada predicción 🔮
//
// Por dentro: ejecuta comprobador/*.test.jsx con Vitest (monta tus componentes en un navegador sin ventana, happy-dom)
// y te enseña el resultado en español. No hace falta tocarlo.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
if (!existsSync(join(RAIZ, "node_modules", "vitest"))) {
  console.log("✘ Faltan las dependencias. Primero (1 vez, con internet):  docker compose run --rm web npm install");
  process.exit(1);
}
const { EMPEZAR = {}, TITULO = "Comprobador" } = await import("./pistas.mjs");

const filtro = process.argv.slice(2).find((a) => !a.startsWith("--"));
const salidaJson = "/tmp/comprobador-vitest.json";
const PORQUES = "/tmp/comprobador-porques";
rmSync(salidaJson, { force: true });
rmSync(PORQUES, { recursive: true, force: true });
mkdirSync(PORQUES, { recursive: true });
const r = spawnSync(
  join(RAIZ, "node_modules", ".bin", "vitest"),
  ["run", "--reporter=json", `--outputFile=${salidaJson}`, "--silent", "--testTimeout=8000"],
  { cwd: RAIZ, encoding: "utf8", env: { ...process.env, FORCE_COLOR: "0", PORQUES }, timeout: 60000, killSignal: "SIGKILL" },
);

const color = process.stdout.isTTY || process.env.FORCE_COLOR === "1";
const c = (cod, t) => (color ? `\x1b[${cod}m${t}\x1b[0m` : t);
const ICONO = { bien: c("1;32", "✔"), mal: c("1;31", "✘"), pendiente: c("1;33", "⏳") };

if (!existsSync(salidaJson) && (r.error?.code === "ETIMEDOUT" || r.signal)) {
  console.log(c("1;31", "✘ Las pruebas no terminan (más de 1 minuto): tu código se ha quedado en un bucle."));
  console.log(c("36", "💡 En React casi siempre es un bucle de renders: un set… que se llama AL PINTAR. Busca onClick={funcion(…)}"));
  console.log(c("36", "   (con paréntesis se ejecuta al pintar; tiene que ser onClick={() => funcion(…)}) o un set… suelto antes del return."));
  process.exit(1);
}
if (!existsSync(salidaJson)) {
  console.log(c("1;31", "✘ No se han podido ejecutar las pruebas."));
  const texto = `${r.stdout ?? ""}\n${r.stderr ?? ""}`;
  console.log(texto.split("\n").filter((l) => /Error|error|src\//.test(l)).slice(0, 6).join("\n") || texto.slice(0, 800));
  console.log(c("36", "💡 Casi siempre es un error de sintaxis en un .jsx (una etiqueta sin cerrar, dos elementos sin <>…</>)."));
  process.exit(1);
}

// Los porqués de las predicciones 🔮 (los escriben las pruebas en ficheros sueltos)
const porques = {};
for (const f of readdirSync(PORQUES)) Object.assign(porques, JSON.parse(readFileSync(join(PORQUES, f), "utf8")));

const informe = JSON.parse(readFileSync(salidaJson, "utf8"));
const bloques = new Map();
for (const fichero of informe.testResults) {
  // Si un fichero de pruebas ni siquiera carga (error de sintaxis en tu código), Vitest lo dice aquí
  if (fichero.assertionResults.length === 0 && fichero.message) {
    const linea = fichero.message.split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 3).join(" · ").replace(/\/app\//g, "");
    const b = (fichero.name.match(/bloque(\d+)/) ?? [])[1] ?? "?";
    if (!bloques.has(b)) bloques.set(b, { titulo: `Bloque ${b}`, pruebas: [] });
    bloques.get(b).pruebas.push({ id: `${b}.·`, texto: "Cargar tus ficheros", estado: "mal", detalle: `💥 ${linea}` });
    continue;
  }
  for (const a of fichero.assertionResults) {
    const titulo = a.ancestorTitles[0] ?? "Pruebas";
    const b = (titulo.match(/(\d+)/) ?? [])[1] ?? "?";
    if (!bloques.has(b)) bloques.set(b, { titulo, pruebas: [] });
    const [id, ...resto] = a.title.split(" · ");
    const texto = resto.join(" · ");
    const mensaje = (a.failureMessages ?? []).join("\n");
    let estado = a.status === "passed" ? "bien" : "mal";
    if (estado === "mal" && /Sin hacer/.test(mensaje)) estado = "pendiente";
    let detalle = "";
    if (estado === "mal") {
      const primera = mensaje.split("\n")[0].replace(/^(AssertionError|Error|TypeError|ReferenceError): /, "");
      const dondeEsta = mensaje.split("\n").find((l) => l.includes("/src/"));
      detalle = primera + (dondeEsta ? `  (${dondeEsta.trim().replace(/^at\s+/, "").replace(/^.*\/src\//, "src/")})` : "");
    }
    bloques.get(b).pruebas.push({ id, texto, estado, detalle, ejemplo: texto.startsWith("👀") });
  }
}

const elegidos = [...bloques.entries()].filter(([b]) => !filtro || b === filtro).sort(([a], [b]) => Number(a) - Number(b));
if (elegidos.length === 0) {
  console.log(`No existe el bloque «${filtro}». Bloques: ${[...bloques.keys()].join(", ")}`);
  process.exit(2);
}

console.log(c("1", `\n${TITULO}`));
let bien = 0;
let total = 0;
let pistaDada = false;
const resumen = [];
for (const [b, { titulo, pruebas }] of elegidos) {
  console.log(c("1", `\n━━ ${titulo} ━━`));
  let ok = 0;
  let t = 0;
  for (const p of pruebas.sort((x, y) => Number(x.id.split(".")[1]) - Number(y.id.split(".")[1]))) {
    const marca = p.ejemplo ? c("2", " (ya resuelto: léelo)") : "";
    console.log(`  ${ICONO[p.estado]} ${c("1", p.id.padEnd(5))} ${p.texto}${marca}`);
    if (p.detalle) console.log(`         ${c("31", p.detalle)}`);
    if (filtro && porques[p.id]) for (const l of porques[p.id]) console.log(c(l.startsWith("✔") ? "32" : "33", `         ${l}`));
    const pista = EMPEZAR[p.id];
    if (pista && p.estado !== "bien" && (filtro || !pistaDada)) {
      console.log(c("36", `         💡 ${pista}`));
      if (!filtro) console.log(c("2", `            (con «npm run comprobar ${b}», una 💡 en cada ejercicio; y en la web, «🆘 ¿Atascado?» al final del bloque)`));
      pistaDada = true;
    }
    t++;
    if (p.estado === "bien") ok++;
  }
  bien += ok;
  total += t;
  resumen.push(`Bloque ${b}: ${ok}/${t}`);
}
console.log(c("1", "\n━━ Resumen ━━"));
console.log("  " + resumen.join("   "));
console.log(bien === total ? c("1;32", `\n  🎉 ${bien} de ${total}: todo en verde. Ahora, respuestas.md.`) : c("1", `\n  ${bien} de ${total} en verde.`));
process.exit(0);
