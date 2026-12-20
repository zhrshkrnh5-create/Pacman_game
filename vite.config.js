import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The preview proxy forwards the sandbox hostname, which changes per environment.
// `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` (set by the platform, passed through
// Compose) is appended to allowedHosts by Vite >= 6.1, so no host is hardcoded.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: ['.localhost', 'localhost', '127.0.0.1'],
  },
})
