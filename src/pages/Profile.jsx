import React from 'react'
import { Helmet } from 'react-helmet-async'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import DevDesc from '../components/DevDesc'
import Skills from '../components/Skills'
import Experience from '../components/Experience'
import Contact from '../components/Contact'
import ProfileProjects from '../components/ProfileProjects'

function Profile() {
  const pageName = 'Profile'

  return (
    <div className="Profile page">
      <Helmet>
        <title>Brian Kamwera – Web Developer in Lilongwe, Malawi</title>
        <meta name="description" content="Meet Brian Kamwera, founder and full-stack web developer at Softkhlome. Explore his skills, experience, and live client work." />
        <link rel="canonical" href="https://softkhlome.vercel.app/developer" />
        <link rel="alternate" hrefLang="en-MW" href="https://softkhlome.vercel.app/developer" />
        <link rel="alternate" hrefLang="en" href="https://softkhlome.vercel.app/developer" />
        <link rel="alternate" hrefLang="x-default" href="https://softkhlome.vercel.app/developer" />
        <meta property="og:site_name" content="Softkhlome – Lilongwe, Malawi" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:locale:alternate" content="en_US" />
        <meta property="og:type" content="profile" />
        <meta property="profile:first_name" content="Brian" />
        <meta property="profile:last_name" content="Kamwera" />
        <meta property="profile:username" content="BrianKamwera" />
        <meta property="og:title" content="Brian Kamwera – Web Developer in Lilongwe, Malawi" />
        <meta property="og:description" content="Meet Brian Kamwera, founder and full-stack web developer at Softkhlome. Explore his skills, experience, and live client work." />
        <meta property="og:image" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta property="og:image:secure_url" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="720" />
        <meta property="og:image:height" content="696" />
        <meta property="og:image:alt" content="Brian Kamwera – Softkhlome Lead Web Developer" />
        <meta property="og:url" content="https://softkhlome.vercel.app/developer" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:domain" content="softkhlome.vercel.app" />
        <meta name="twitter:url" content="https://softkhlome.vercel.app/developer" />
        <meta name="twitter:title" content="Brian Kamwera – Web Developer in Lilongwe, Malawi" />
          <meta name="twitter:description" content="Meet Brian Kamwera, founder and full-stack React developer at Softkhlome in Lilongwe, Malawi. Explore skills, experience, and live client work." />
        <meta name="twitter:image" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta name="twitter:image:alt" content="Brian Kamwera – Softkhlome" />
        <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": "https://softkhlome.vercel.app/developer#webpage",
              "name": "Brian Kamwera – Web Developer in Lilongwe, Malawi",
              "url": "https://softkhlome.vercel.app/developer",
              "inLanguage": "en-MW",
              "isPartOf": { "@id": "https://softkhlome.vercel.app/#website" },
              "mainEntity": {
                "@type": "Person",
                "@id": "https://softkhlome.vercel.app/#founder",
                "name": "Brian Kamwera",
                "jobTitle": "Founder & Lead Full-Stack Web Developer",
                "url": "https://softkhlome.vercel.app/developer",
                "worksFor": { "@id": "https://softkhlome.vercel.app/#localbusiness" },
                "sameAs": [
                  "https://github.com/As244-350-df",
                  "https://www.instagram.com/softkhlome/"
                ],
                "knowsAbout": [
                  "React.js",
                  "JavaScript ES6+",
                  "Node.js",
                  "HTML5 & CSS3",
                  "Responsive Web Architecture",
                  "Full-Stack Web Development",
                  "UI/UX Design"
                ],
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "26 Bunda Mitundu",
                  "addressLocality": "Lilongwe",
                  "addressRegion": "Central Region",
                  "addressCountry": "MW"
                }
              }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://softkhlome.vercel.app/" },
                { "@type": "ListItem", "position": 2, "name": "Developer Profile", "item": "https://softkhlome.vercel.app/developer" }
              ]
            }
          ]
        })}
        </script>
      </Helmet>
      <NavBar pageName={pageName} />
      <main>
        <DevDesc />
        <section className="py-5" style={{ backgroundColor: 'var(--bs-secondary-bg)', borderTop: '1px solid var(--bs-border-color)' }}>
          <ProfileProjects />
        </section>
        <Experience pageName={pageName} />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default Profile