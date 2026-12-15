/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served by GitHub Pages at https://helloozc.github.io/portfolio-website/
export default defineConfig({
  base: '/portfolio-website/',
  plugins: [react(), tailwindcss()],
  // Dev and preview servers run on the dev-pc machine and are opened from the Mac as http://dev-pc:<port>/
  server: { allowedHosts: ['dev-pc'] },
  preview: { allowedHosts: ['dev-pc'] },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
  },
})
