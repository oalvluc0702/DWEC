// 🔮 Bloque 5 · Con LIBROS de datos.js (ábrelo), ¿qué da cada expresión? Escribe el valor (texto entre comillas,
// número o true/false sin comillas). Luego: docker compose run --rm web npm run comprobar 5
export const predicciones = {
  a: undefined, // LIBROS.filter((l) => l.disponible).length
  b: undefined, // LIBROS.map((l) => l.anio).toSorted((x, y) => x - y)[0]
  c: undefined, // LIBROS.toSorted((x, y) => x.paginas - y.paginas)[0].titulo
  d: undefined, // const a = [3, 1, 2]; a.toSorted(); a[0]
  e: undefined, // const a = [3, 1, 2]; a.sort();     a[0]
};
