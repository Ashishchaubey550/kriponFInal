import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import seoPages from './scripts/seo-pages.js'

export default defineConfig({
  plugins: [react(), seoPages()],
  build: {
    target: 'es2020',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info']
      }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'gsap-vendor': ['gsap', '@gsap/react'],
        }
      }
    },
    cssMinify: true,
    assetsInlineLimit: 4096,
  },
})
