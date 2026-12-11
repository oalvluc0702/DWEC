import react from "@vitejs/plugin-react";

export default {
  plugins: [react()],
  server: {
    host: true, // para abrir la página desde tu navegador, fuera del contenedor
    port: 5173,
    watch: { usePolling: true }, // Docker no siempre avisa de que has guardado: Vite lo mira él
    // Bloque C: lo que empieza por /api se lo pasa al contenedor «api»
    proxy: {
      "/api": { target: "http://api:3000", rewrite: (ruta) => ruta.replace(/^\/api/, "") },
    },
  },
};
