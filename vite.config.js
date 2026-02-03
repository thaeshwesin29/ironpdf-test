import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  root: 'public/assets/src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    minify: 'terser',
    rollupOptions: {
      input: {
        app: path.resolve(__dirname, 'public/assets/src/main.js'), // JS entry
      },
      output: {
        assetFileNames: (asset) => {
          if (asset.name && asset.name.endsWith('.css')) {
            return 'css/style.min.css'; // Output CSS file
          }
          return 'assets/[name][extname]';
        },
      },
    },
  },
});
