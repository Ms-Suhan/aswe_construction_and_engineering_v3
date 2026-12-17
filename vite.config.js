import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { vitePrerenderPlugin } from 'vite-prerender-plugin'
// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
      react(),
      vitePrerenderPlugin({
      renderTarget: '#root',
      prerenderScript: '/src/prerender.jsx',
      additionalPrerenderRoutes: ['/'], // add extra routes here
    }),
{ name: "force-exit", apply: "build", enforce: "post",
    closeBundle() { setTimeout(() => process.exit(0), 100); } }
      
       ],
})
