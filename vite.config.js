import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' gör att sajten fungerar oavsett var den ligger
// (t.ex. https://mybrindesjo.github.io/myPortfolioPages/ eller Netlify).
export default defineConfig({
  plugins: [react()],
  base: './',
})
