import siteMeta from './plugins/siteMeta.js';

// Configurazione di Vite.
// - Il sito è una pagina unica (index.html) con "pagine" interne gestite via #hash
//   (#catalogo, #blog, ...): non servono regole di routing sul server.
// - Immagini e video sono in public/ e vengono copiati così come sono in dist/.
export default {
  plugins: [siteMeta()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
};
