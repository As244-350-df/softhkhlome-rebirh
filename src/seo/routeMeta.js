import {
  ALL_COURSES,
  ACADEMY_CATEGORIES,
  getCategoryBySlug,
  getCourseBySlug,
  getModuleBySlug,
  getLessonBySlug
} from '../data/academy/index.js'
import {
  getIndexablePartners,
  getPartnerBySlug,
  isValidHttpUrl
} from '../data/partners.js'

export const DEFAULT_BASE_URL = 'https://softkhlome.vercel.app'
export const DEFAULT_IMAGE_PATH = '/logo(2).png'

export const LEGACY_REDIRECTS = {
  '/developers': '/developer',
  '/profile': '/developer',
  '/Profile': '/developer',
  '/Policy': '/policy',
  '/Terms': '/terms'
}

export function getBaseUrl(override) {
  const raw =
    override ||
    (typeof globalThis !== 'undefined' &&
      (globalThis.process?.env?.SITE_URL || globalThis.process?.env?.APP_URL)) ||
    DEFAULT_BASE_URL
  const cleaned = String(raw).trim().replace(/\/+$/, '')
  if (!cleaned) return DEFAULT_BASE_URL
  // Never emit ephemeral dev preview or legacy Firebase web.app URLs as canonical.
  if (!override && /run\.app|localhost|127\.0\.0\.1|web\.app/i.test(cleaned)) {
    return DEFAULT_BASE_URL
  }
  return cleaned
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function safeJsonLd(data) {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
}

function stripMarkdown(text) {
  return String(text ?? '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

function truncateDescription(text, maxLen = 160) {
  const clean = stripMarkdown(text)
  if (clean.length <= maxLen) return clean
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`
}

export function normalizePathname(rawUrl) {
  try {
    const pathname = String(rawUrl || '/').split('?')[0].split('#')[0] || '/'
    if (pathname === '/') return '/'
    return pathname.replace(/\/+$/, '') || '/'
  } catch {
    return '/'
  }
}

export function resolveRouteSeo(rawUrl, baseUrlOverride) {
  const baseUrl = getBaseUrl(baseUrlOverride)
  const defaultImage = `${baseUrl}${DEFAULT_IMAGE_PATH}`
  const rawPath = normalizePathname(rawUrl)

  if (LEGACY_REDIRECTS[rawPath]) {
    const target = LEGACY_REDIRECTS[rawPath]
    return {
      statusCode: 301,
      redirectTo: target,
      title: 'Redirecting – Softkhlome',
      description: 'Redirecting to the canonical Softkhlome page.',
      canonical: `${baseUrl}${target}`,
      ogType: 'website',
      image: defaultImage,
      imageAlt: 'Softkhlome – Web Development & Software Company in Lilongwe, Malawi',
      robots: 'noindex, follow',
      heading: 'Redirecting…',
      summary: `Moved permanently to ${target}.`,
      jsonLd: null
    }
  }

  const pathname = rawPath

  if (pathname === '/') {
    const title = 'Softkhlome – Web Development Company in Lilongwe, Malawi'
    const description =
      'Softkhlome is a web development and design company in Lilongwe, Malawi building fast websites, React apps, and custom software. Request a quote today.'
    return {
      statusCode: 200,
      title,
      description,
      canonical: `${baseUrl}/`,
      ogType: 'website',
      image: defaultImage,
      imageAlt: 'Softkhlome – Web Development & Software Company in Lilongwe, Malawi',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      heading: title,
      summary:
        'Softkhlome builds fast, mobile-first business websites, custom React and Python web applications, brand identity design, and practical programming training in Malawi.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${baseUrl}/#webpage`,
        url: `${baseUrl}/`,
        name: title,
        description,
        inLanguage: 'en-MW',
        isPartOf: { '@id': `${baseUrl}/#website` },
        about: { '@id': `${baseUrl}/#localbusiness` }
      }
    }
  }

  if (pathname === '/about') {
    const title = 'About Softkhlome – Web Agency in Lilongwe, Malawi'
    const description =
      "Discover Softkhlome's story, engineering principles, and founder Brian Kamwera. Custom web development and UI design in Lilongwe, Malawi."
    const canonical = `${baseUrl}/about`
    return {
      statusCode: 200,
      title,
      description,
      canonical,
      ogType: 'website',
      image: defaultImage,
      imageAlt: 'Softkhlome Web Agency Logo',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      heading: title,
      summary:
        'Founded by Brian Kamwera in Lilongwe, Softkhlome builds fast responsive websites, custom React web apps, and strategic UI/UX systems for Malawian businesses.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'AboutPage',
            '@id': `${canonical}#webpage`,
            name: title,
            url: canonical,
            description,
            inLanguage: 'en-MW',
            isPartOf: { '@id': `${baseUrl}/#website` },
            mainEntity: { '@id': `${baseUrl}/#localbusiness` }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'About', item: canonical }
            ]
          }
        ]
      }
    }
  }

  if (pathname === '/partners') {
    const title = 'Partners & Recommended Solutions – Softkhlome'
    const description =
      'Discover vetted business software, cloud hosting, and technology solutions recommended by Softkhlome to complement our web development, design, and training.'
    const canonical = `${baseUrl}/partners`
    const listedPartners = getIndexablePartners()
    return {
      statusCode: 200,
      title,
      description,
      canonical,
      ogType: 'website',
      image: defaultImage,
      imageAlt: 'Softkhlome Partners & Recommended Solutions',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      heading: title,
      summary: description,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            inLanguage: 'en-MW',
            isPartOf: { '@id': `${baseUrl}/#website` },
            about: { '@id': `${baseUrl}/#localbusiness` },
            mainEntity: { '@id': `${canonical}#partner-list` }
          },
          {
            '@type': 'ItemList',
            '@id': `${canonical}#partner-list`,
            name: 'Softkhlome Partners & Recommended Solutions',
            numberOfItems: listedPartners.length,
            itemListElement: listedPartners.map((p, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: p.name,
              url: `${baseUrl}/partners/${p.slug}`,
              description: p.shortDescription
            }))
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Partners & Solutions', item: canonical }
            ]
          }
        ]
      }
    }
  }

  if (pathname.startsWith('/partners/')) {
    const slug = pathname.slice('/partners/'.length).split('/')[0]
    const partner = getPartnerBySlug(slug, { includeUnpublished: false })
    if (partner) {
      const canonical = `${baseUrl}/partners/${partner.slug}`
      const title = partner.seoTitle || `${partner.name} – Softkhlome Partner`
      const description = truncateDescription(partner.seoDescription || partner.shortDescription)
      const hasWebsite = isValidHttpUrl(partner.websiteUrl)
      const ogImageUrl = partner.ogImage ? `${baseUrl}${partner.ogImage}` : defaultImage
      const logoUrl =
        partner.logoApproved && partner.logoLight ? `${baseUrl}${partner.logoLight}` : undefined
      return {
        statusCode: 200,
        title,
        description,
        canonical,
        ogType: 'website',
        image: ogImageUrl,
        imageAlt: partner.relationshipType
          ? `${partner.name} – Softkhlome ${partner.relationshipType}`
          : `${partner.name} – Softkhlome Partner`,
        robots: partner.indexable
          ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
          : 'noindex, follow',
        heading: partner.name,
        summary: description,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${canonical}#webpage`,
              url: canonical,
              name: title,
              description,
              inLanguage: 'en-MW',
              isPartOf: { '@id': `${baseUrl}/#website` },
              primaryImageOfPage: {
                '@type': 'ImageObject',
                url: ogImageUrl
              },
              about: {
                '@type': 'Organization',
                name: partner.name,
                ...(hasWebsite ? { url: partner.websiteUrl, sameAs: [partner.websiteUrl] } : {}),
                ...(logoUrl ? { logo: logoUrl } : {}),
                description: partner.fullDescription || partner.shortDescription,
                ...(partner.productsAndServices?.length
                  ? {
                      hasOfferCatalog: {
                        '@type': 'OfferCatalog',
                        name: `${partner.name} Solutions`,
                        itemListElement: partner.productsAndServices.map((item) => ({
                          '@type': 'Offer',
                          itemOffered: {
                            '@type': 'Service',
                            name: item.title,
                            description: item.description
                          }
                        }))
                      }
                    }
                  : {})
              }
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                { '@type': 'ListItem', position: 2, name: 'Partners & Solutions', item: `${baseUrl}/partners` },
                { '@type': 'ListItem', position: 3, name: partner.name, item: canonical }
              ]
            }
          ]
        }
      }
    }
    return {
      statusCode: 404,
      title: 'Partner Not Found – Softkhlome',
      description: 'The requested Softkhlome partner profile is unavailable or has not been published.',
      canonical: `${baseUrl}${pathname}`,
      ogType: 'website',
      image: defaultImage,
      imageAlt: 'Softkhlome – Partner Not Found',
      robots: 'noindex, nofollow',
      heading: 'Partner Profile Unavailable',
      summary: 'This partner listing has not been published yet or may have moved.',
      jsonLd: null
    }
  }

  if (pathname.startsWith('/go/')) {
    return {
      statusCode: 404,
      title: 'Referral Link – Softkhlome',
      description: 'Outbound partner referral redirect.',
      canonical: `${baseUrl}/partners`,
      ogType: 'website',
      image: defaultImage,
      imageAlt: 'Softkhlome Partner Referral',
      robots: 'noindex, nofollow, noarchive',
      heading: 'Partner Referral',
      summary: 'Referral redirect route.',
      jsonLd: null
    }
  }

  if (pathname === '/developer') {
    const title = 'Brian Kamwera – Web Developer in Lilongwe, Malawi'
    const description =
      'Meet Brian Kamwera, founder and full-stack React developer at Softkhlome in Lilongwe, Malawi. Explore skills, experience, and live client work.'
    const canonical = `${baseUrl}/developer`
    return {
      statusCode: 200,
      title,
      description,
      canonical,
      ogType: 'profile',
      image: defaultImage,
      imageAlt: 'Brian Kamwera – Softkhlome Lead Web Developer',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      extraHead:
        '<meta data-rh="true" property="profile:first_name" content="Brian" />\n' +
        '    <meta data-rh="true" property="profile:last_name" content="Kamwera" />\n' +
        '    <meta data-rh="true" property="profile:username" content="BrianKamwera" />',
      heading: title,
      summary:
        'Founder and lead full-stack developer at Softkhlome specializing in React, Node.js, Python, responsive design, and production web engineering in Malawi.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfilePage',
            '@id': `${canonical}#webpage`,
            name: title,
            url: canonical,
            inLanguage: 'en-MW',
            isPartOf: { '@id': `${baseUrl}/#website` },
            mainEntity: { '@id': `${baseUrl}/#founder` }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Developer Profile', item: canonical }
            ]
          }
        ]
      }
    }
  }

  if (pathname === '/policy') {
    const title = 'Privacy Policy – Softkhlome Web Studio Malawi'
    const description =
      "Read Softkhlome's Privacy Policy to learn how we collect, safeguard, and manage your personal data and cookie preferences in Malawi."
    const canonical = `${baseUrl}/policy`
    return {
      statusCode: 200,
      title,
      description,
      canonical,
      ogType: 'website',
      image: defaultImage,
      imageAlt: 'Softkhlome – Privacy Policy',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      heading: title,
      summary: description,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            name: title,
            url: canonical,
            description,
            inLanguage: 'en-MW',
            isPartOf: { '@id': `${baseUrl}/#website` },
            publisher: { '@id': `${baseUrl}/#localbusiness` }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: canonical }
            ]
          }
        ]
      }
    }
  }

  if (pathname === '/terms') {
    const title = 'Terms of Service – Softkhlome Web Studio Malawi'
    const description =
      "Review Softkhlome's Terms of Service outlining project engagement guidelines, intellectual property, and service policies in Malawi."
    const canonical = `${baseUrl}/terms`
    return {
      statusCode: 200,
      title,
      description,
      canonical,
      ogType: 'website',
      image: defaultImage,
      imageAlt: 'Softkhlome – Terms of Service',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      heading: title,
      summary: description,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            name: title,
            url: canonical,
            description,
            inLanguage: 'en-MW',
            isPartOf: { '@id': `${baseUrl}/#website` },
            publisher: { '@id': `${baseUrl}/#localbusiness` }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: canonical }
            ]
          }
        ]
      }
    }
  }

  if (pathname === '/learn') {
    const title = 'Softkhlome Academy – Programming & Computer Science mu Chichewa'
    const description =
      'Phunzirani Programming (Python, JavaScript, C++, Java), Web Development (HTML, CSS, React, Node.js), SQL Databases, Computer Science, ndi Office Skills mu Chichewa.'
    const canonical = `${baseUrl}/learn`
    return {
      statusCode: 200,
      title,
      description,
      canonical,
      ogType: 'website',
      image: defaultImage,
      imageAlt: 'Softkhlome Academy – Chichewa Programming Platform',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      heading: title,
      summary:
        `Maphunziro ${ALL_COURSES.length} a ukadaulo wa makompyuta mu Chichewa ndi English okhala ndi ma interactive sandboxes, ma quiz, ndi ma certificate.`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            inLanguage: ['ny-MW', 'en-MW']
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Academy', item: canonical }
            ]
          }
        ]
      }
    }
  }

  if (pathname === '/learn/licensing') {
    const title = 'Source & Licensing Registry – Softkhlome Academy Malawi'
    const description =
      'Verified open-source technical documentation references, attribution notices, and original Chichewa curriculum compliance policy.'
    const canonical = `${baseUrl}/learn/licensing`
    return {
      statusCode: 200,
      title,
      description,
      canonical,
      ogType: 'website',
      image: defaultImage,
      imageAlt: 'Softkhlome Academy Source & Licensing Registry',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      heading: title,
      summary: description,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: title,
            description,
            inLanguage: ['en-MW', 'ny-MW']
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Academy', item: `${baseUrl}/learn` },
              { '@type': 'ListItem', position: 3, name: 'Licensing Registry', item: canonical }
            ]
          }
        ]
      }
    }
  }

  if (pathname.startsWith('/learn/')) {
    const segments = pathname
      .slice('/learn/'.length)
      .split('/')
      .filter(Boolean)
      .map((seg) => {
        try {
          return decodeURIComponent(seg)
        } catch {
          return seg
        }
      })

    if (segments.length === 1) {
      const slug = segments[0]
      const category = getCategoryBySlug(slug)
      if (category) {
        const canonical = `${baseUrl}${category.route}`
        const title = `${category.title} mu Chichewa – Softkhlome Academy Malawi`
        const description = truncateDescription(category.description)
        return {
          statusCode: 200,
          title,
          description,
          canonical,
          ogType: 'website',
          image: defaultImage,
          imageAlt: `${category.title} – Softkhlome Academy`,
          robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          heading: `${category.chichewaTitle} (${category.title})`,
          summary: description,
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': `${canonical}#webpage`,
                url: canonical,
                name: `${category.title} – Softkhlome Academy`,
                description,
                inLanguage: ['ny-MW', 'en-MW']
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: `${baseUrl}/learn` },
                  { '@type': 'ListItem', position: 3, name: category.title, item: canonical }
                ]
              }
            ]
          }
        }
      }

      const course = getCourseBySlug(slug)
      if (course) {
        const canonical = `${baseUrl}/learn/${course.slug}`
        const title = `${course.title} mu Chichewa – Softkhlome Academy Malawi`
        const description = truncateDescription(`${course.chichewaTitle}: ${course.description}`)
        const cat = getCategoryBySlug(course.category)
        return {
          statusCode: 200,
          title,
          description,
          canonical,
          ogType: 'website',
          image: defaultImage,
          imageAlt: `${course.title} – Softkhlome Academy`,
          robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          heading: `${course.chichewaTitle} (${course.title})`,
          summary: description,
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Course',
                '@id': `${canonical}#course`,
                name: course.chichewaTitle || course.title,
                description,
                url: canonical,
                inLanguage: ['ny-MW', 'en-MW'],
                provider: {
                  '@type': 'Organization',
                  name: 'Softkhlome Academy',
                  sameAs: `${baseUrl}/learn`
                }
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: `${baseUrl}/learn` },
                  ...(cat
                    ? [{ '@type': 'ListItem', position: 3, name: cat.title, item: `${baseUrl}${cat.route}` }]
                    : []),
                  {
                    '@type': 'ListItem',
                    position: cat ? 4 : 3,
                    name: course.title,
                    item: canonical
                  }
                ]
              }
            ]
          }
        }
      }
    }

    if (segments.length === 3 && segments[1] === 'module') {
      const [courseSlug, , moduleId] = segments
      const course = getCourseBySlug(courseSlug)
      const foundMod = course ? getModuleBySlug(courseSlug, moduleId) : null
      const mod = foundMod?.module || foundMod
      if (course && mod && mod.id) {
        const canonical = `${baseUrl}/learn/${course.slug}/module/${mod.id}`
        const modTitle = stripMarkdown(mod.titleEn || mod.title)
        const title = `${modTitle} – ${course.title} | Softkhlome Academy`
        const description = truncateDescription(mod.summaryEn || mod.summary || course.description)
        return {
          statusCode: 200,
          title,
          description,
          canonical,
          ogType: 'website',
          image: defaultImage,
          imageAlt: `${modTitle} – Softkhlome Academy`,
          robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          heading: modTitle,
          summary: description,
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'LearningResource',
                '@id': `${canonical}#module`,
                name: modTitle,
                description,
                url: canonical,
                inLanguage: ['ny-MW', 'en-MW'],
                isPartOf: `${baseUrl}/learn/${course.slug}`
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: `${baseUrl}/learn` },
                  { '@type': 'ListItem', position: 3, name: course.title, item: `${baseUrl}/learn/${course.slug}` },
                  { '@type': 'ListItem', position: 4, name: modTitle, item: canonical }
                ]
              }
            ]
          }
        }
      }
    }

    if (segments.length === 2) {
      const [courseSlug, lessonSlug] = segments
      const course = getCourseBySlug(courseSlug)
      const found = course ? getLessonBySlug(courseSlug, lessonSlug) : null
      const lesson = found?.lesson || found
      if (course && lesson && lesson.slug) {
        const canonical = `${baseUrl}/learn/${course.slug}/${lesson.slug}`
        const lessonTitle = stripMarkdown(lesson.titleEn || lesson.title)
        const title = `${lessonTitle} – ${course.title} | Softkhlome Academy`
        const description = truncateDescription(
          lesson.introductionEn || lesson.introduction || lesson.description || course.description
        )
        return {
          statusCode: 200,
          title,
          description,
          canonical,
          ogType: 'article',
          image: defaultImage,
          imageAlt: `${lessonTitle} – Softkhlome Academy`,
          robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          heading: lessonTitle,
          summary: description,
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'LearningResource',
                '@id': `${canonical}#lesson`,
                name: lessonTitle,
                description,
                url: canonical,
                inLanguage: ['ny-MW', 'en-MW'],
                isPartOf: `${baseUrl}/learn/${course.slug}`
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: `${baseUrl}/learn` },
                  { '@type': 'ListItem', position: 3, name: course.title, item: `${baseUrl}/learn/${course.slug}` },
                  { '@type': 'ListItem', position: 4, name: lessonTitle, item: canonical }
                ]
              }
            ]
          }
        }
      }
    }
  }

  return {
    statusCode: 404,
    title: 'Page Not Found – Softkhlome',
    description: 'The requested page could not be found on Softkhlome.',
    canonical: `${baseUrl}${pathname}`,
    ogType: 'website',
    image: defaultImage,
    imageAlt: 'Softkhlome – Page Not Found',
    robots: 'noindex, nofollow',
    heading: 'Page Not Found',
    summary: 'The page you are looking for may have moved or does not exist.',
    jsonLd: null
  }
}

/**
 * Strips leading React 19 hoisted metadata tags (<title>, <meta>, <link>)
 * from renderToString() subtree output so #root starts at the real React DOM node
 * and hydrateRoot() matches without warnings.
 */
export function extractHoistedHeadTags(renderedHtml) {
  let rest = String(renderedHtml || '')
  const hoisted = []
  const leadingTagRe = /^\s*(?:<title\b[^>]*>[\s\S]*?<\/title>|<meta\b[^>]*\/?>|<link\b[^>]*\/?>)/i

  while (true) {
    const match = rest.match(leadingTagRe)
    if (!match) break
    hoisted.push(match[0].trim())
    rest = rest.slice(match[0].length)
  }

  return {
    hoistedHead: hoisted.join('\n    '),
    bodyHtml: rest
  }
}

/**
 * Injects route-specific SEO tags and server-rendered React markup into index.html
 * without duplicating <title>, <meta>, or <link rel="canonical"> elements.
 */
export function injectSsrIntoTemplate(template, { appHtml, seo, fallbackNotice = false }) {
  const escapedTitle = escapeHtml(seo.title)
  const escapedDesc = escapeHtml(seo.description)
  const escapedAlt = escapeHtml(seo.imageAlt)
  const escapedCanonical = escapeHtml(seo.canonical)
  const escapedImage = escapeHtml(seo.image)
  const escapedRobots = escapeHtml(seo.robots)
  const schemaTag = seo.jsonLd
    ? `    <script data-ssr-ld="true" type="application/ld+json">${safeJsonLd(seo.jsonLd)}</script>`
    : ''

  const bodyMarkup = fallbackNotice
    ? `<div data-ssr-fallback="true" style="max-width:760px;margin:3rem auto;padding:2rem;font-family:'Plus Jakarta Sans',sans-serif;line-height:1.6"><h1>${escapeHtml(seo.heading)}</h1><p>${escapeHtml(seo.summary)}</p><p><a href="/">Home</a> · <a href="/partners">Partners</a> · <a href="/learn">Softkhlome Academy</a> · <a href="/about">About</a> · <a href="/developer">Developer</a></p></div>`
    : appHtml

  let html = template
    .replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title data-rh="true">${escapedTitle}</title>`)
    .replace(
      /<meta[^>]*name="description"[^>]*>/i,
      `<meta data-rh="true" name="description" content="${escapedDesc}" />`
    )
    .replace(
      /<meta[^>]*name="robots"[^>]*>/i,
      `<meta data-rh="true" name="robots" content="${escapedRobots}" />`
    )
    .replace(
      /<link[^>]*rel="canonical"[^>]*>/i,
      `<link data-rh="true" rel="canonical" href="${escapedCanonical}" />`
    )
    .replace(
      /(<link[^>]*rel="alternate"[^>]*hreflang="en-MW"[^>]*href=")[^"]*("[^>]*>)/gi,
      `$1${escapedCanonical}$2`
    )
    .replace(
      /(<link[^>]*rel="alternate"[^>]*hreflang="en"[^>]*href=")[^"]*("[^>]*>)/gi,
      `$1${escapedCanonical}$2`
    )
    .replace(
      /(<link[^>]*rel="alternate"[^>]*hreflang="x-default"[^>]*href=")[^"]*("[^>]*>)/gi,
      `$1${escapedCanonical}$2`
    )
    .replace(
      /<meta[^>]*property="og:type"[^>]*>/i,
      `<meta data-rh="true" property="og:type" content="${escapeHtml(seo.ogType)}" />`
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
      `<meta data-rh="true" property="og:url" content="${escapedCanonical}" />`
    )
    .replace(
      /<meta[^>]*property="og:image"[^>]*>/i,
      `<meta data-rh="true" property="og:image" content="${escapedImage}" />`
    )
    .replace(
      /<meta[^>]*property="og:image:secure_url"[^>]*>/i,
      `<meta data-rh="true" property="og:image:secure_url" content="${escapedImage}" />`
    )
    .replace(
      /<meta[^>]*property="og:image:alt"[^>]*>/i,
      `<meta data-rh="true" property="og:image:alt" content="${escapedAlt}" />`
    )
    .replace(
      /<meta[^>]*name="twitter:url"[^>]*>/i,
      `<meta data-rh="true" name="twitter:url" content="${escapedCanonical}" />`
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
      /<meta[^>]*name="twitter:image"[^>]*>/i,
      `<meta data-rh="true" name="twitter:image" content="${escapedImage}" />`
    )
    .replace(
      /<meta[^>]*name="twitter:image:alt"[^>]*>/i,
      `<meta data-rh="true" name="twitter:image:alt" content="${escapedAlt}" />`
    )
    .replace(
      /<noscript>[\s\S]*?<\/noscript>/i,
      `<noscript><div style="max-width:960px;margin:1rem auto;padding:0.75rem 1.25rem;font-family:sans-serif;font-size:0.9rem;border-top:1px solid #e2e8f0"><strong>${escapeHtml(seo.heading)}</strong> — JavaScript is disabled; interactive code sandboxes, quizzes, and theme switching require JavaScript. <a href="/">Home</a> | <a href="/partners">Partners</a> | <a href="/learn">Academy</a> | <a href="/about">About</a> | <a href="/developer">Developer</a></div></noscript>`
    )

  const extraHeadChunk = [seo.extraHead ? `    ${seo.extraHead}` : '', schemaTag]
    .filter(Boolean)
    .join('\n')

  if (html.includes('<!--app-head-->')) {
    html = html.replace('<!--app-head-->', extraHeadChunk)
  } else if (extraHeadChunk) {
    html = html.replace(/<\/head>/i, `${extraHeadChunk}\n  </head>`)
  }

  if (html.includes('<!--app-html-->')) {
    html = html.replace('<!--app-html-->', () => bodyMarkup)
  } else {
    html = html.replace('<div id="root"></div>', () => `<div id="root">${bodyMarkup}</div>`)
  }

  return html
}

export function buildSitemapXml(baseUrlOverride, lastmod = '2026-12-08') {
  const baseUrl = getBaseUrl(baseUrlOverride)
  const seen = new Set()
  const entries = []

  const add = (pathStr, changefreq, priority) => {
    const url = `${baseUrl}${pathStr}`
    if (seen.has(url)) return
    seen.add(url)
    entries.push({ url, changefreq, priority })
  }

  add('/', 'weekly', '1.0')
  add('/about', 'monthly', '0.9')
  add('/partners', 'monthly', '0.88')
  for (const partner of getIndexablePartners()) {
    add(`/partners/${partner.slug}`, 'monthly', '0.82')
  }
  add('/developer', 'monthly', '0.9')
  add('/policy', 'yearly', '0.6')
  add('/terms', 'yearly', '0.6')
  add('/learn', 'weekly', '0.95')
  add('/learn/licensing', 'monthly', '0.7')

  for (const cat of ACADEMY_CATEGORIES) {
    add(cat.route, 'weekly', '0.88')
  }

  for (const course of ALL_COURSES) {
    add(`/learn/${course.slug}`, 'weekly', '0.85')
    for (const mod of course.modules || []) {
      add(`/learn/${course.slug}/module/${mod.id}`, 'monthly', '0.75')
      for (const lesson of mod.lessons || []) {
        add(`/learn/${course.slug}/${lesson.slug}`, 'monthly', '0.78')
      }
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries
    .map(
      (entry) =>
        `  <url><loc>${escapeHtml(entry.url)}</loc><lastmod>${lastmod}</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`
    )
    .join('\n')}\n</urlset>\n`
}
