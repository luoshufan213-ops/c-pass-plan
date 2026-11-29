// C 编译后端地址：公网部署时由 VITE_C_BACKEND_URL 环境变量指定，
// 默认同源 /api/run（对应 Vercel Serverless Function，无需跨域、无硬编码本地地址）。
export const C_API_URL: string = (import.meta.env.VITE_C_BACKEND_URL as string | undefined) ?? '/api/run'
