import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import express from 'express'
import compression from 'compression'
import { registerAcademyTutorRoutes } from './server/academyTutorRoute.js'
import { registerPartnerRoutes } from './server/partnerRedirectRoute.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isProduction = process.env.NODE_ENV === 'production'
const port = isProduction ? Number(process.env.PORT) || 3000 : 3000
const host = process.env.HOST || '0.0.0.0'

const STATIC_EXT_RE =
  /\.(?:js|mjs|cjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|eot|pdf|docx?|json|webmanifest|txt|xml)$/i

async function createSsrServer({ startServer = true } = {}) {
  const app = express()
  app.disable('x-powered-by')

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
    next()
  })

  app.get('/healthz', (_req, res) => {
    res.status(200).json({ status: 'ok', mode: isProduction ? 'production' : 'development' })
  })

  registerAcademyTutorRoutes(app)
  registerPartnerRoutes(app)

  let vite = null
  let prodTemplate = ''
  let prodEntry = null

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite')
    vite = await createViteServer({
      server: {
        middlewareMode: true,
        host: '0.0.0.0',
        allowedHosts: true
      },
      appType: 'custom'
    })
    app.use(vite.middlewares)
  } else {
    app.use(compression())
    const clientDir = path.resolve(__dirname, 'dist/client')
    const serverEntryPath = path.resolve(__dirname, 'dist/server/entry-server.js')

    if (!fs.existsSync(path.join(clientDir, 'index.html'))) {
      throw new Error('Missing dist/client/index.html. Run `npm run build` first.')
    }
    if (!fs.existsSync(serverEntryPath)) {
      throw new Error('Missing dist/server/entry-server.js. Run `npm run build` first.')
    }

    prodTemplate = fs.readFileSync(path.join(clientDir, 'index.html'), 'utf8')
    prodEntry = await import(pathToFileURL(serverEntryPath).href)

    app.use(
      '/assets',
      express.static(path.join(clientDir, 'assets'), {
        immutable: true,
        maxAge: '1y',
        index: false
      })
    )

    app.use(
      express.static(clientDir, {
        index: false,
        setHeaders(res, filePath) {
          if (filePath.endsWith('sitemap.xml') || filePath.endsWith('robots.txt')) {
            res.setHeader('Cache-Control', 'public, max-age=3600')
          } else if (/\.(?:png|jpe?g|gif|webp|svg|ico|woff2?)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
          }
        }
      })
    )
  }

  // Dynamic XML sitemap fallback in dev (or if static file missing)
  app.get('/sitemap.xml', async (_req, res, next) => {
    try {
      const staticSitemap = path.resolve(
        __dirname,
        isProduction ? 'dist/client/sitemap.xml' : 'public/sitemap.xml'
      )
      if (fs.existsSync(staticSitemap)) {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8')
        res.setHeader('Cache-Control', 'public, max-age=3600')
        return res.sendFile(staticSitemap)
      }
      const mod = isProduction
        ? prodEntry
        : await vite.ssrLoadModule('/src/entry-server.jsx')
      const canonicalSiteUrl = (() => {
        const c = String(process.env.SITE_URL || process.env.APP_URL || '').trim()
        if (!c || /run\.app|localhost|127\.0\.0\.1|web\.app/i.test(c)) {
          return 'https://softkhlome.vercel.app'
        }
        return c.replace(/\/+$/, '')
      })()
      const xml = mod.buildSitemapXml(canonicalSiteUrl)
      res.setHeader('Content-Type', 'application/xml; charset=utf-8')
      res.setHeader('Cache-Control', 'public, max-age=3600')
      return res.status(200).send(xml)
    } catch (err) {
      return next(err)
    }
  })

  // Route-aware SSR handler for all application paths
  app.use(async (req, res) => {
    const reqUrl = req.originalUrl || '/'
    const cleanPath = reqUrl.split('?')[0]

    if (cleanPath.startsWith('/api/')) {
      return res.status(404).json({ error: 'API route not found.' })
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return res.status(405).send('Method Not Allowed')
    }

    // Avoid rendering HTML shells for missing static asset requests
    if (STATIC_EXT_RE.test(cleanPath) && !cleanPath.endsWith('.html')) {
      return res.status(404).type('text/plain').send('Not Found')
    }

    let template = ''
    let entry = null

    try {
      if (!isProduction) {
        const rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8')
        template = await vite.transformIndexHtml(reqUrl, rawTemplate)
        entry = await vite.ssrLoadModule('/src/entry-server.jsx')
      } else {
        template = prodTemplate
        entry = prodEntry
      }

      const canonicalBaseUrl = (() => {
        const c = String(process.env.SITE_URL || process.env.APP_URL || '').trim()
        if (!c || /run\.app|localhost|127\.0\.0\.1|web\.app/i.test(c)) {
          return 'https://softkhlome.vercel.app'
        }
        return c.replace(/\/+$/, '')
      })()
      const result = entry.render(reqUrl, { baseUrl: canonicalBaseUrl })

      if (result.statusCode === 301 && result.redirectTo) {
        return res.redirect(301, result.redirectTo)
      }

      const html = entry.injectSsrIntoTemplate(template, {
        appHtml: result.appHtml,
        seo: result.seo
      })

      res.status(result.statusCode)
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      if (isProduction) {
        res.setHeader(
          'Cache-Control',
          result.statusCode === 200
            ? 'public, max-age=0, s-maxage=300, stale-while-revalidate=600'
            : 'no-store'
        )
      } else {
        res.setHeader('Cache-Control', 'no-store')
      }
      return res.end(req.method === 'HEAD' ? undefined : html)
    } catch (err) {
      if (!isProduction && vite) {
        vite.ssrFixStacktrace(err)
      }
      console.error(`[SSR] Failed to render "${reqUrl}":`, err)

      // Graceful fallback: return route metadata + accessible shell so client app can still boot
      try {
        const fallbackTemplate =
          template ||
          fs.readFileSync(
            path.resolve(__dirname, isProduction ? 'dist/client/index.html' : 'index.html'),
            'utf8'
          )
        const seo = entry?.resolveRouteSeo
          ? entry.resolveRouteSeo(reqUrl, 'https://softkhlome.vercel.app')
          : {
              title: 'Softkhlome – Web Development Company in Lilongwe, Malawi',
              description:
                'Softkhlome web engineering studio and Chichewa programming academy in Lilongwe, Malawi.',
              canonical: 'https://softkhlome.vercel.app/',
              ogType: 'website',
              image: 'https://softkhlome.vercel.app/logo(2).png',
              imageAlt: 'Softkhlome Logo',
              robots: 'noindex, follow',
              heading: 'Softkhlome Studio & Academy',
              summary: 'Loading interactive content…',
              jsonLd: null
            }

        const fallbackHtml = entry?.injectSsrIntoTemplate
          ? entry.injectSsrIntoTemplate(fallbackTemplate, {
              appHtml: '',
              seo,
              fallbackNotice: true
            })
          : fallbackTemplate.replace(
              '<!--app-html-->',
              '<div data-ssr-fallback="true" style="padding:2rem;text-align:center;font-family:sans-serif">Loading Softkhlome…</div>'
            )

        res.status(500).setHeader('Content-Type', 'text/html; charset=utf-8')
        res.setHeader('Cache-Control', 'no-store')
        return res.end(req.method === 'HEAD' ? undefined : fallbackHtml)
      } catch {
        return res.status(500).type('text/plain').send('Internal Server Error')
      }
    }
  })

  if (startServer) {
    app.listen(port, () => {
      console.log(
        `[SSR] Softkhlome server listening on http://${host}:${port} (${isProduction ? 'production' : 'development'})`
      )
    })
  }

  return app
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))

if (isDirectRun) {
  createSsrServer().catch((err) => {
    console.error('[SSR] Fatal startup error:', err)
    process.exit(1)
  })
}

export { createSsrServer }
