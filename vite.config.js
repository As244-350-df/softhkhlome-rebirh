import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

import { ALL_COURSES, ACADEMY_CATEGORIES } from './src/data/academy/index.js'

const BASE_URL = 'https://softkhlome.web.app'

const ACADEMY_STATIC_ROUTES = [
  {
    file: 'learn.html',
    url: `${BASE_URL}/learn`,
    title: 'Softkhlome Academy – Programming & Computer Science mu Chichewa',
    description:
      'Phunzirani Programming (Python, JavaScript, C++, Java), Web Development (HTML, CSS, React, Node.js), SQL Databases, Computer Science, ndi Office Skills mu Chichewa.',
    ogType: 'website',
    imageAlt: 'Softkhlome Academy – Chichewa Programming Platform',
    heading: 'Softkhlome Academy – Phunzirani Programming & Computer Science mu Chichewa',
    summary:
      'Maphunziro 54 a ukadaulo wa makompyuta mu Chichewa okhala ndi ma interactive sandboxes, ma quiz, ndi ma certificate.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${BASE_URL}/learn#webpage`,
          url: `${BASE_URL}/learn`,
          name: 'Softkhlome Academy – Programming & Computer Science mu Chichewa',
          inLanguage: ['ny-MW', 'en-MW']
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Academy', item: `${BASE_URL}/learn` }
          ]
        }
      ]
    }
  },
  {
    file: 'learn/licensing.html',
    url: `${BASE_URL}/learn/licensing`,
    title: 'Source & Licensing Registry – Softkhlome Academy Malawi',
    description:
      'Verified open-source technical documentation references, attribution notices, and original Chichewa curriculum compliance policy.',
    ogType: 'website',
    imageAlt: 'Softkhlome Academy Source & Licensing Registry',
    heading: 'Source & Licensing Registry – Softkhlome Academy',
    summary:
      'Documentation attribution, license compliance status, and original Chichewa authorship statement for Softkhlome Academy.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      url: `${BASE_URL}/learn/licensing`,
      name: 'Source & Licensing Registry – Softkhlome Academy Malawi'
    }
  },
  ...ACADEMY_CATEGORIES.map((cat) => ({
    file: `learn/${cat.slug}.html`,
    url: `${BASE_URL}${cat.route}`,
    title: `${cat.title} mu Chichewa – Softkhlome Academy Malawi`,
    description: cat.description,
    ogType: 'website',
    imageAlt: `${cat.title} – Softkhlome Academy`,
    heading: `${cat.chichewaTitle} (${cat.title})`,
    summary: cat.description,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      url: `${BASE_URL}${cat.route}`,
      name: `${cat.title} – Softkhlome Academy`,
      description: cat.description
    }
  })),
  ...ALL_COURSES.map((course) => ({
    file: `learn/${course.slug}.html`,
    url: `${BASE_URL}/learn/${course.slug}`,
    title: `${course.title} mu Chichewa – Softkhlome Academy Malawi`,
    description: `${course.chichewaTitle}: ${course.description}`,
    ogType: 'website',
    imageAlt: `${course.title} – Softkhlome Academy`,
    heading: `${course.chichewaTitle} (${course.title})`,
    summary: course.description,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: course.chichewaTitle || course.title,
      description: course.description,
      url: `${BASE_URL}/learn/${course.slug}`,
      inLanguage: ['ny-MW', 'en-MW'],
      provider: {
        '@type': 'Organization',
        name: 'Softkhlome Academy',
        sameAs: `${BASE_URL}/learn`
      }
    }
  })),
  ...ALL_COURSES.flatMap((course) =>
    (course.modules || []).flatMap((module) => {
      const moduleUrl = `${BASE_URL}/learn/${course.slug}/module/${module.id}`
      const moduleRoute = {
        file: `learn/${course.slug}/module/${module.id}.html`,
        url: moduleUrl,
        title: `${module.titleEn || module.title} – ${course.title} | Softkhlome Academy`,
        description: module.summaryEn || module.summary || course.description,
        ogType: 'website',
        imageAlt: `${module.titleEn || module.title} – Softkhlome Academy`,
        heading: module.titleEn || module.title,
        summary: module.summaryEn || module.summary || course.description,
        schema: {
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: module.titleEn || module.title,
          description: module.summaryEn || module.summary || course.description,
          url: moduleUrl,
          inLanguage: ['ny-MW', 'en-MW'],
          isPartOf: `${BASE_URL}/learn/${course.slug}`
        }
      }

      const lessonRoutes = (module.lessons || []).map((lesson) => {
        const lessonUrl = `${BASE_URL}/learn/${course.slug}/${lesson.slug}`
        return {
          file: `learn/${course.slug}/${lesson.slug}.html`,
          url: lessonUrl,
          title: `${lesson.titleEn || lesson.title} – ${course.title} | Softkhlome Academy`,
          description: lesson.introduction || lesson.description || course.description,
          ogType: 'article',
          imageAlt: `${lesson.titleEn || lesson.title} – Softkhlome Academy`,
          heading: lesson.titleEn || lesson.title,
          summary: lesson.introduction || lesson.description || course.description,
          schema: {
            '@context': 'https://schema.org',
            '@type': 'LearningResource',
            name: lesson.titleEn || lesson.title,
            description: lesson.introduction || lesson.description || course.description,
            url: lessonUrl,
            inLanguage: ['ny-MW', 'en-MW'],
            isPartOf: `${BASE_URL}/learn/${course.slug}`
          }
        }
      })

      return [moduleRoute, ...lessonRoutes]
    })
  )
]

const STATIC_ROUTES = [
  {
    file: 'about.html',
    url: `${BASE_URL}/about`,
    title: 'About Softkhlome – Web Agency in Lilongwe, Malawi',
    description:
      "Discover Softkhlome's story, engineering principles, and founder Brian Kamwera. Custom web development and UI design in Lilongwe, Malawi.",
    ogType: 'website',
    imageAlt: 'Softkhlome Web Agency Logo',
    heading: 'About Softkhlome – Web Agency in Lilongwe, Malawi',
    summary:
      'Founded by Brian Kamwera in Lilongwe, Softkhlome builds fast responsive websites, custom React web apps, and strategic UI/UX systems for Malawian businesses.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${BASE_URL}/about#webpage`,
          name: 'About Softkhlome – Web Agency in Lilongwe, Malawi',
          url: `${BASE_URL}/about`,
          description:
            "Discover Softkhlome's story, engineering principles, and founder Brian Kamwera. Custom web development and UI design in Lilongwe, Malawi.",
          inLanguage: 'en-MW',
          isPartOf: { '@id': `${BASE_URL}/#website` },
          mainEntity: { '@id': `${BASE_URL}/#localbusiness` }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'About', item: `${BASE_URL}/about` }
          ]
        }
      ]
    }
  },
  {
    file: 'developer.html',
    url: `${BASE_URL}/developer`,
    title: 'Brian Kamwera – Web Developer in Lilongwe, Malawi',
    description:
      'Meet Brian Kamwera, founder and full-stack React developer at Softkhlome in Lilongwe, Malawi. Explore skills, experience, and live client work.',
    ogType: 'profile',
    extraHead:
      '    <meta data-rh="true" property="profile:first_name" content="Brian" />\n' +
      '    <meta data-rh="true" property="profile:last_name" content="Kamwera" />\n' +
      '    <meta data-rh="true" property="profile:username" content="BrianKamwera" />',
    imageAlt: 'Brian Kamwera – Softkhlome Lead Web Developer',
    heading: 'Brian Kamwera – Web Developer in Lilongwe, Malawi',
    summary:
      'Founder and lead full-stack developer at Softkhlome specializing in React, Node.js, Python, responsive design, and production web engineering in Malawi.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          '@id': `${BASE_URL}/developer#webpage`,
          name: 'Brian Kamwera – Web Developer in Lilongwe, Malawi',
          url: `${BASE_URL}/developer`,
          inLanguage: 'en-MW',
          isPartOf: { '@id': `${BASE_URL}/#website` },
          mainEntity: { '@id': `${BASE_URL}/#founder` }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Developer Profile', item: `${BASE_URL}/developer` }
          ]
        }
      ]
    }
  },
  {
    file: 'policy.html',
    url: `${BASE_URL}/policy`,
    title: 'Privacy Policy – Softkhlome Web Studio Malawi',
    description:
      "Read Softkhlome's Privacy Policy to learn how we collect, safeguard, and manage your personal data and cookie preferences in Malawi.",
    ogType: 'website',
    imageAlt: 'Softkhlome – Privacy Policy',
    heading: 'Privacy Policy – Softkhlome Web Studio Malawi',
    summary:
      'Learn how Softkhlome collects, uses, safeguards, and respects your personal information and cookie preferences in Malawi.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/policy#webpage`,
          name: 'Privacy Policy – Softkhlome Web Studio Malawi',
          url: `${BASE_URL}/policy`,
          description:
            "Read Softkhlome's Privacy Policy to learn how we collect, safeguard, and manage your personal data and cookie preferences in Malawi.",
          inLanguage: 'en-MW',
          isPartOf: { '@id': `${BASE_URL}/#website` },
          publisher: { '@id': `${BASE_URL}/#localbusiness` }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${BASE_URL}/policy` }
          ]
        }
      ]
    }
  },
  {
    file: 'terms.html',
    url: `${BASE_URL}/terms`,
    title: 'Terms of Service – Softkhlome Web Studio Malawi',
    description:
      "Review Softkhlome's Terms of Service outlining project engagement guidelines, intellectual property, and service policies in Malawi.",
    ogType: 'website',
    imageAlt: 'Softkhlome – Terms of Service',
    heading: 'Terms of Service – Softkhlome Web Studio Malawi',
    summary:
      'Review project engagement terms, intellectual property policies, and operational guidelines for Softkhlome in Malawi.',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/terms#webpage`,
          name: 'Terms of Service – Softkhlome Web Studio Malawi',
          url: `${BASE_URL}/terms`,
          description:
            "Review Softkhlome's Terms of Service outlining project engagement guidelines, intellectual property, and service policies in Malawi.",
          inLanguage: 'en-MW',
          isPartOf: { '@id': `${BASE_URL}/#website` },
          publisher: { '@id': `${BASE_URL}/#localbusiness` }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: `${BASE_URL}/terms` }
          ]
        }
      ]
    }
  },
  ...ACADEMY_STATIC_ROUTES
]

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function staticRouteHtmlPlugin() {
  return {
    name: 'softkhlome-static-route-html',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const indexPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexPath)) return

      const baseHtml = fs.readFileSync(indexPath, 'utf8')

      const invalidRoutes = STATIC_ROUTES.filter((route) =>
        !route.title || !route.description || !route.url || !route.schema
      )
      if (invalidRoutes.length > 0) {
        throw new Error(`SEO metadata is incomplete for: ${invalidRoutes.map((route) => route.url).join(', ')}`)
      }

      const sitemapEntries = [
        { url: `${BASE_URL}/`, changefreq: 'weekly', priority: '1.0' },
        ...STATIC_ROUTES.map((route) => ({
          url: route.url,
          changefreq: 'monthly',
          priority: route.url === `${BASE_URL}/learn` ? '0.95' : route.url.includes('/learn/') ? '0.8' : '0.9'
        }))
      ].filter((entry, index, entries) => entries.findIndex((item) => item.url === entry.url) === index)

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries
        .map((entry) => `  <url><loc>${escapeHtml(entry.url)}</loc><lastmod>2026-12-04</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`)
        .join('\n')}\n</urlset>\n`

      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8')
      fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), sitemap, 'utf8')

      for (const route of STATIC_ROUTES) {
        const escapedTitle = escapeHtml(route.title)
        const escapedDesc = escapeHtml(route.description)
        const escapedAlt = escapeHtml(route.imageAlt)
        const schemaTag = `<script data-rh="true" type="application/ld+json">${JSON.stringify(route.schema)}</script>`

        let html = baseHtml
          .replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title data-rh="true">${escapedTitle}</title>`)
          .replace(
            /<meta[^>]*name="description"[^>]*>/i,
            `<meta data-rh="true" name="description" content="${escapedDesc}" />`
          )
          .replace(
            /<link[^>]*rel="canonical"[^>]*>/i,
            `<link data-rh="true" rel="canonical" href="${route.url}" />`
          )
          .replace(
            /(<link[^>]*rel="alternate"[^>]*hreflang="en-MW"[^>]*href=")[^"]*("[^>]*>)/gi,
            `$1${route.url}$2`
          )
          .replace(
            /(<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*href=")[^"]*("[^>]*>)/gi,
            `$1${route.url}$2`
          )
          .replace(
            /(<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*href=")[^"]*("[^>]*>)/gi,
            `$1${route.url}$2`
          )
          .replace(
            /<meta[^>]*property="og:type"[^>]*>/i,
            `<meta data-rh="true" property="og:type" content="${route.ogType}" />`
          )
          .replace(
            /<meta[^>]*property="og:title"[^>]*>/i,
            `<meta data-rh="true" property="og:title" content="${escapedTitle}" />`
          )
          .replace(
            /<meta[^>]*property="og:description"[^>]*>/i,
            `<meta data-rh="true" property="og:description" content="${escapedDesc}" />`
          )
          .replace(
            /<meta[^>]*property="og:url"[^>]*>/i,
            `<meta data-rh="true" property="og:url" content="${route.url}" />`
          )
          .replace(
            /<meta[^>]*property="og:image:alt"[^>]*>/i,
            `<meta data-rh="true" property="og:image:alt" content="${escapedAlt}" />`
          )
          .replace(
            /<meta[^>]*name="twitter:url"[^>]*>/i,
            `<meta data-rh="true" name="twitter:url" content="${route.url}" />`
          )
          .replace(
            /<meta[^>]*name="twitter:title"[^>]*>/i,
            `<meta data-rh="true" name="twitter:title" content="${escapedTitle}" />`
          )
          .replace(
            /<meta[^>]*name="twitter:description"[^>]*>/i,
            `<meta data-rh="true" name="twitter:description" content="${escapedDesc}" />`
          )
          .replace(
            /<meta[^>]*name="twitter:image:alt"[^>]*>/i,
            `<meta data-rh="true" name="twitter:image:alt" content="${escapedAlt}" />`
          )
          .replace(
            /<noscript>[\s\S]*?<\/noscript>/i,
            `<noscript><div style="max-width:960px;margin:2rem auto;padding:1.5rem;font-family:sans-serif;line-height:1.6"><h1>${escapeHtml(route.heading)}</h1><p>${escapeHtml(route.summary)}</p><p><a href="/">Home</a> | <a href="/learn">Softkhlome Academy (Chichewa)</a> | <a href="/about">About Softkhlome</a> | <a href="/developer">Developer</a> | <a href="/policy">Privacy Policy</a> | <a href="/terms">Terms of Service</a></p></div></noscript>`
          )
          .replace(
            /<\/head>/i,
            `${route.extraHead ? `${route.extraHead}\n` : ''}    ${schemaTag}\n  </head>`
          )

        const outPath = path.join(distDir, route.file)
        fs.mkdirSync(path.dirname(outPath), { recursive: true })
        fs.writeFileSync(outPath, html, 'utf8')
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticRouteHtmlPlugin()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
})
