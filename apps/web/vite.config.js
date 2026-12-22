
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Khammas-3D-Guide/',
  plugins: [react(), tailwindcss()],
})
