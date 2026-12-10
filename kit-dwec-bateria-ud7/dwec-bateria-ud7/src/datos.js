// datos.js — El catálogo de la biblioteca del instituto. Lo usan todos los bloques. No hace falta tocarlo.
export const LIBROS = [
  { isbn: "111", titulo: "Momo", autor: "Michael Ende", anio: 1973, genero: "Fantasía", paginas: 300, disponible: true },
  { isbn: "222", titulo: "Dune", autor: "Frank Herbert", anio: 1965, genero: "Ciencia ficción", paginas: 600, disponible: false },
  { isbn: "333", titulo: "El Principito", autor: "Antoine de Saint-Exupéry", anio: 1943, genero: "Fantasía", paginas: 96, disponible: true },
  { isbn: "444", titulo: "Kindred", autor: "Octavia E. Butler", anio: 1979, genero: "Ciencia ficción", paginas: 264, disponible: true },
  { isbn: "555", titulo: "La sombra del viento", autor: "Carlos Ruiz Zafón", anio: 2001, genero: "Misterio", paginas: 576, disponible: false },
  { isbn: "666", titulo: "Klara y el Sol", autor: "Kazuo Ishiguro", anio: 2021, genero: "Ciencia ficción", paginas: 320, disponible: true },
];

export const CURSO = "2026/27";
export const NOVEDAD_DESDE = 2020; // un libro de este año o posterior es «Novedad»
