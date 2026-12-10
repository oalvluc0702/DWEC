# Explícalo con tus palabras

Cuando tengas el comprobador en verde, contesta aquí sin mirar los apuntes (2–4 líneas cada una).
Es lo que te preguntarán en la defensa de la práctica.

1. ¿Por qué en JSX se escribe `className` y no `class`? ¿Qué hace React con `{"<b>hola</b>"}` y por qué es bueno?

       Se escribe 'className' porque son palabras reservadas de javaScript y no puede utilizarlos. y esa cadena de caracteres la escapa, protegiendo ante ataques de inyecciones

2. En `TarjetaLibro`, ¿por qué usas `<Autor … />` en vez de copiar su `<p>`? ¿Qué ganas si mañana cambia el formato del autor?

       Ganas que si en un futuro quieres escribir muchos autores o cargarlos desde otra fuente de datos, solo basta con imprimir las tarjetas con el componente autor sin que cambie nada más
3. ¿Qué es `children`? Pon un ejemplo de un componente de la batería que no sabe qué lleva dentro.

4. ¿Por qué `{reservas && <p>…</p>}` puede pintar un «0»? ¿Cómo lo evitas?

5. ¿Para qué sirve la `key` de una lista y por qué el isbn es mejor que el índice del `map`?
