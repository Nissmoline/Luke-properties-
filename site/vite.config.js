import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // Public files belong to the client build only.
  publicDir: isSsrBuild ? false : 'public',
}))
