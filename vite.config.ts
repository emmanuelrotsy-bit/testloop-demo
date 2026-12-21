import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Écoute sur toutes les interfaces : la preview TestLoop joint le dev server depuis l'extérieur
    // de la sandbox, sur un port fixe.
    host: true,
    port: 5173,
    strictPort: true,
  },
})
