import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createEnquiryRouter } from './server/index.mjs';

function kongPoshApiPlugin(): Plugin {
  return {
    name: 'kong-posh-enquiry-api',
    configureServer(server) {
      server.middlewares.use('/api', createEnquiryRouter());
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api', createEnquiryRouter());
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), kongPoshApiPlugin()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
