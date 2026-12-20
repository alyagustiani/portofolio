import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // base './' supaya aset juga jalan bila dibuka dari subfolder
  base: './',
  plugins: [react()],
})
