import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Em dev, roda as funções de /api como a Vercel faria em produção.
const devApi = (): Plugin => ({
  name: 'dev-api',
  configureServer(server) {
    Object.assign(process.env, loadEnv('development', process.cwd(), ''))
    server.middlewares.use('/api/now-playing', async (_req, res) => {
      const { GET } = await server.ssrLoadModule('/api/now-playing.ts')
      const response: Response = await GET()
      res.setHeader('Content-Type', 'application/json')
      res.end(await response.text())
    })
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
})
