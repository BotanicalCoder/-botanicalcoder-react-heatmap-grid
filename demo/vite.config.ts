import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: '@your-scope/react-heatmap-grid/styles.css',
        replacement: fileURLToPath(
          new URL('../src/styles.css', import.meta.url)
        ),
      },
      {
        find: '@your-scope/react-heatmap-grid',
        replacement: fileURLToPath(new URL('../src', import.meta.url)),
      },
    ],
  },
  server: { port: 5173, open: true },
});
