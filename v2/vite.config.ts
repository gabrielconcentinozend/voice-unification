import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr()],
  server: { port: 3000 },
  // Relative base so built asset URLs work when served from a GitHub Pages
  // project subpath (https://<org>.github.io/<repo>/prototype/). Without this
  // the page deploys blank because /assets/* requests 404.
  base: './',
})
