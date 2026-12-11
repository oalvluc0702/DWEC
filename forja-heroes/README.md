# ⚔️ P3 · Forja de héroes · kit de inicio

Esta carpeta es tu proyecto de la Práctica 3 de DWEC (la del 2.º trimestre). Ya está todo montado y funcionando: React,
Vite, ESLint, Prettier y una API de prueba, cada cosa en su contenedor de Docker. En tu ordenador no se instala nada.
Lo que falta es la Forja: eso lo escribes tú, siguiendo el enunciado.

## Arrancar

Abre una terminal **dentro de esta carpeta** (`forja-heroes/`):

```bash
docker compose run --rm web npm install   # solo la primera vez (con internet): descarga las librerías
docker compose up                          # enciende la forja (Ctrl+C para apagarla)
```

| Dirección | Qué es |
|---|---|
| <http://localhost:5173> | Tu página. Se pone al día sola cada vez que guardas |
| <http://localhost:3000/heroes> | La API de prueba (la usarás en el bloque C) |

## Qué hay aquí

```text
forja-heroes/
├── src/
│   ├── App.jsx           ✍️ aquí empiezas en el A1
│   ├── componentes/      ✍️ aquí irán tus componentes (está vacía)
│   ├── main.jsx          enciende App dentro de la página (no se toca)
│   └── estilos.css       el aspecto de pergamino y cuero (no hace falta tocarlo)
├── api/db.json           los héroes de la API de prueba (bloque C)
├── public/clases.csv     la guía de clases en CSV (bloque C)
├── index.html            la página vacía con su <div id="root"> (no se toca)
├── compose.yaml          los contenedores: la página (web) y la API (api)
├── package.json          las librerías y los atajos (npm run …)
├── vite.config.js        Vite: el puerto y el paso de /api a la API
├── eslint.config.js      las reglas de calidad
└── docker/como-tu.mjs    hace que los ficheros que se crean sean tuyos (no se toca)
```

## Las órdenes de cada día

| Orden | Para qué |
|---|---|
| `docker compose up` | Encender la página y la API |
| `docker compose run --rm web npm run lint` | ESLint: los errores de calidad (cuentan en la nota) |
| `docker compose run --rm web npm run formato` | Prettier: deja el código bien formateado |
| `docker compose run --rm web npm install` | Si clonas el repositorio en otro ordenador |

Todo lo demás (qué hacer, en qué orden y cómo comprobarlo) está en el enunciado de la práctica.
