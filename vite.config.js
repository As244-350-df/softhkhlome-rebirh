import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { buildSitemapXml } from './src/seo/routeMeta.js'

function sitemapGeneratorPlugin() {
  let isSsrBuild = false
  let resolvedOutDir = 'dist/client'

  return {
    name: 'softkhlome-sitemap-generator',
    configResolved(config) {
      isSsrBuild = Boolean(config.build?.ssr)
      resolvedOutDir = config.build?.outDir || 'dist/client'
    },
    closeBundle() {
      if (isSsrBuild) return
      const outDir = path.resolve(process.cwd(), resolvedOutDir)
      if (!fs.existsSync(outDir)) return

      const sitemap = buildSitemapXml(process.env.APP_URL)
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap, 'utf8')
      fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), sitemap, 'utf8')
    }
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), sitemapGeneratorPlugin()],
  ssr: {
    noExternal: isSsrBuild ? true : []
  },
  build: {
    outDir: isSsrBuild ? 'dist/server' : 'dist/client',
    emptyOutDir: true,
    rollupOptions: isSsrBuild
      ? {
          input: 'src/entry-server.jsx',
          output: {
            entryFileNames: 'entry-server.js'
          }
        }
      : undefined
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true
  }
}))
