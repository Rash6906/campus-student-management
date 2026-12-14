import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// "open: true" makes `npm run dev` open your browser automatically.
export default defineConfig({
  plugins: [react()],
  server: { open: true },
  build: {
    chunkSizeWarningLimit: 700, // the charts library is large; that's expected
    rollupOptions: {
      output: {
        // Split big libraries into their own files so the browser can cache them.
        manualChunks: {
          charts: ['recharts'],
          motion: ['framer-motion'],
        },
      },
    },
  },
})
