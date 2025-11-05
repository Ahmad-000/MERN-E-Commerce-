import { defineConfig } from 'vite'
// import flowbitePlugin from "flowbite/plugin"
import tailwindcss from '@tailwindcss/vite'

import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react()
  ],
  server: {
    proxy: {
      "/api/" : "http://localhost:5000",
      "/uploads/": "http://localhost:5000"
    }
  }
})
