import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
      // Disable HMR as instructed by the system constraints
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    // Output static assets into the expected 'dist/' folder for AI Studio deployment
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    }
  };
});
