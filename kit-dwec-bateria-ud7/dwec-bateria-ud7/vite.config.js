// vite.config.js — Vite sirve la página de la batería en http://localhost:5173 (dentro de Docker) y entiende JSX
// gracias al plugin de React. El comprobador (Vitest) monta tus componentes en un navegador sin ventana (happy-dom).
// No hace falta tocarlo.
import react from "@vitejs/plugin-react";

export default {
  plugins: [react()],
  server: {
    host: "0.0.0.0", // para poder abrirla desde tu navegador, fuera del contenedor
    port: 5173,
    strictPort: true,
    // En Windows y Mac, Docker no siempre avisa de que has guardado: así Vite lo mira él mismo
    watch: { usePolling: true, interval: 300 },
  },
  test: { environment: "happy-dom", include: ["comprobador/**/*.test.jsx"] },
};
