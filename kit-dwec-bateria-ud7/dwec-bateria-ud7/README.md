# DWEC · Batería de ejercicios de la UD7 (React: JSX, componentes, props y listas)

**Opcional** y **no cuenta para la nota**: es para practicar la UD7 antes del apartado A1 de la práctica del trimestre (Forja de héroes).

Se trabaja **igual que en la práctica**: todo con `docker compose` (Node, Vite y React van dentro del contenedor; en tu
ordenador no se instala nada más).

```bash
docker compose run --rm web npm install            # 1 vez, con internet
docker compose run --rm web npm run comprobar      # todos los bloques (al empezar: 5 de 30, los ejemplos 👀)
docker compose run --rm web npm run comprobar 3    # solo el bloque 3: una 💡 en cada ejercicio y el porqué de cada 🔮
docker compose up                                  # la página en http://localhost:5173 (Ctrl+C para pararla)
```

1. Lee la explicación de cada bloque en la web de DWEC: **Practicar → UD7 · React: componentes y props**.
2. Haz los ejercicios de `src/bloque1` … `src/bloque6`, en orden: en cada fichero, el 👀 de arriba ya está resuelto; los
   🪜 y ✍️ dicen `throw new Error("Sin hacer")`: borra esa línea y escribe el tuyo. Las 🔮, en `predicciones.js`,
   **antes** de probar nada.
3. Para **verlos**: `docker compose up` y abre **http://localhost:5173**. Cada bloque enseña tus componentes con datos
   de ejemplo; con **F12 → Console** ves los avisos de React (la `key`, `class`…).
4. Al terminar, contesta `respuestas.md`.

Los datos (los seis libros de la biblioteca) están en `src/datos.js`.
