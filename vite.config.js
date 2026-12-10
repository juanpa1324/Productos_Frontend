import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import babel from '@rolldown/plugin-babel';

export default defineConfig({
  server: {
    proxy: { '/api': 'http://localhost:4000' },
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()]}),
    tailwindcss(),
  ],
})