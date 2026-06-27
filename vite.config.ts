import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const CSP_HEADERS = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: https://www.themealdb.com https://images.unsplash.com",
    "connect-src 'self' https://www.themealdb.com https://*.supabase.co",
    "font-src 'self' https://fonts.gstatic.com",
    "frame-src 'self' https://www.youtube.com",
    "manifest-src 'self'",
  ].join('; '),
}

export default defineConfig({
  plugins: [react()],
  server: {
    headers: CSP_HEADERS,
  },
  build: {
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
})
