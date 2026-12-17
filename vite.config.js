import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    lib: {
      entry: resolve(__dirname, 'assets/src/index.js'),
      name: 'Folio',
      formats: ['iife', 'es'],
      fileName: (format) => (format === 'es' ? 'folio-editor.esm.js' : 'folio-editor.js'),
    },
    outDir: 'src/Resources/public',
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        assetFileNames: (info) => (info.names?.some((name) => name.endsWith('.css')) ? 'folio-editor.css' : 'folio-[name][extname]'),
      },
    },
  },
})
