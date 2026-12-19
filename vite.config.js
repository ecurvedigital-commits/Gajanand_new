import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Static site generation: every route becomes real HTML (good for SEO).
  ssgOptions: {
    dirStyle: 'nested', // /room/ -> room/index.html (keeps the old URLs)
    formatting: 'minify',
  },
})
