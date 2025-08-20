import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/My-Portfolio/' // ชื่อ repo ต้องตรงกับ GitHub
})
