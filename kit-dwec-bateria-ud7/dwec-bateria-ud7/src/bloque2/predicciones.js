// 🔮 Bloque 2 · Con   function Pag({ n = 3 }) { return <p>{n}</p>; }   ¿qué TEXTO sale? ("" si no sale nada)
// Luego: docker compose run --rm web npm run comprobar 2  (te dice el porqué de cada una)
export const predicciones = {
  a: "3", // <Pag />
  b: "0", // <Pag n={0} />
  c: "3", // <Pag n={undefined} />
  d: "", // <Pag n={null} />
  e: true, // <Pag n="7" />  y  <Pag n={7} />: ¿sale lo mismo? Escribe true o false (sin comillas)
};
