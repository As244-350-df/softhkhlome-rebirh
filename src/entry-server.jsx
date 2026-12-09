import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppProviders, AppRoutes } from './App.jsx'
import {
  resolveRouteSeo,
  extractHoistedHeadTags,
  injectSsrIntoTemplate,
  buildSitemapXml
} from './seo/routeMeta.js'

export function render(url, options = {}) {
  const seo = resolveRouteSeo(url, options.baseUrl)

  if (seo.statusCode === 301 && seo.redirectTo) {
    return {
      statusCode: 301,
      redirectTo: seo.redirectTo,
      appHtml: '',
      hoistedHead: '',
      seo
    }
  }

  const helmetContext = {}
  const rawHtml = renderToString(
    <StrictMode>
      <AppProviders helmetContext={helmetContext}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </AppProviders>
    </StrictMode>
  )

  const { hoistedHead, bodyHtml } = extractHoistedHeadTags(rawHtml)

  return {
    statusCode: seo.statusCode,
    appHtml: bodyHtml,
    hoistedHead,
    seo
  }
}

export { resolveRouteSeo, injectSsrIntoTemplate, buildSitemapXml }
