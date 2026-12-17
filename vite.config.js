import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' para que el build funcione abriéndolo desde cualquier carpeta o subcarpeta (GitHub Pages, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
})
