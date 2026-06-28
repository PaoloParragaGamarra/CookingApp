import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

const CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: https://www.themealdb.com https://images.unsplash.com",
  "connect-src 'self' https://www.themealdb.com https://*.supabase.co",
  "font-src 'self' https://fonts.gstatic.com",
  "frame-src 'self' https://www.youtube.com",
  "manifest-src 'self'",
].join('; ')

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'csp-html',
      transformIndexHtml: {
        order: 'post' as const,
        handler() {
          return [
            {
              tag: 'meta',
              attrs: {
                'http-equiv': 'Content-Security-Policy',
                content: CSP_POLICY,
              },
            },
          ]
        },
      },
    },
    ...(process.env.ANALYZE
      ? [
          visualizer({
            emitFile: true,
            filename: 'stats.html',
            open: true,
          }),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@features': resolve(__dirname, 'src/features'),
    },
  },
  server: {
    headers: {
      'Content-Security-Policy': CSP_POLICY,
    },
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
