import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    mode === 'cloudflare' && {
      name: 'root-image-paths',
      transform(code, id) {
        if (id.endsWith('.ts') && code.includes('/designsworklife/images/')) {
          return code.replaceAll('/designsworklife/images/', '/images/')
        }
      },
    },
  ],
  base: mode === 'cloudflare' ? '/' : '/designsworklife/',
}))
