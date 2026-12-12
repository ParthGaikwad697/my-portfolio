import { copyFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Copy index.html → 404.html so GitHub Pages can load blog routes.
function spaFallback() {
  return {
    name: 'spa-fallback',
    closeBundle() {
      copyFileSync('dist/index.html', 'dist/404.html')
    },
  }
}

// BASE_PATH is set by GitHub Actions for project Pages (/repo-name/).
export default defineConfig({
  plugins: [react(), tailwindcss(), spaFallback()],
  base: process.env.BASE_PATH || '/',
})
