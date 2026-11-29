import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 部署在 /<repo>/ 子路径下，构建时需设置 base；
// Vercel / 本地开发使用根路径。
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true'

export default defineConfig({
  base: isGitHubPages ? '/c-pass-plan/' : '/',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
})
