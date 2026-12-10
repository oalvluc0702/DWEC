// pagina/main.jsx — La página de la batería (docker compose up → http://localhost:5173). No hace falta tocarla.
// Arriba eliges el bloque; abajo ves TUS componentes montados con datos de ejemplo (los de src/bloqueN/galeria.jsx).
// Si un ejercicio está sin hacer, sale ⏳; si revienta, el error. Guarda un fichero de src/ y la página se recarga sola.
import { Component, StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./estilos.css";

const GALERIAS = import.meta.glob("../src/bloque*/galeria.jsx", { eager: true });
const bloques = Object.entries(GALERIAS)
  .map(([ruta, m]) => ({ n: Number(ruta.match(/bloque(\d+)/)[1]), titulo: m.TITULO ?? "", piezas: m.default ?? [] }))
  .sort((a, b) => a.n - b.n);

class Pieza extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (error.message === "Sin hacer") return <p className="pendiente">⏳ Sin hacer todavía</p>;
    return <pre className="revienta">💥 {error.message}</pre>;
  }
}

function Pagina() {
  const [elegido, setElegido] = useState(() => Number(localStorage.getItem("bloque")) || 1);
  const bloque = bloques.find((b) => b.n === elegido) ?? bloques[0];
  const elegir = (n) => {
    setElegido(n);
    try {
      localStorage.setItem("bloque", String(n));
    } catch {
      /* sin almacenamiento: da igual */
    }
  };
  return (
    <div className="bateria">
      <header>
        <h1>{document.title}</h1>
        <nav>
          {bloques.map((b) => (
            <button key={b.n} className={b.n === bloque.n ? "activo" : ""} onClick={() => elegir(b.n)}>
              {b.n} · {b.titulo}
            </button>
          ))}
        </nav>
      </header>
      <main>
        {bloque.piezas.map((p) => (
          <section key={p.titulo} className="pieza">
            <h2>{p.titulo}</h2>
            {p.nota && <p className="nota">{p.nota}</p>}
            <div className="escenario">
              <Pieza>{p.ver()}</Pieza>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Pagina />
  </StrictMode>,
);
