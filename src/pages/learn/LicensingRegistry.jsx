import React, { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import { SplitDiscMatrix } from '../../components/GeometricMotif'
import { useAcademy } from '../../context/academyContext'
import { LICENSING_POLICY_SUMMARY, SOURCE_LICENSING_REGISTRY } from '../../data/academy'

function LicensingRegistry() {
  const { language, setStudyContext } = useAcademy()
  const isEn = language === 'en'

  useEffect(() => {
    setStudyContext({
      pageType: 'licensing',
      language,
      route: '/learn/licensing',
      courseTitle: isEn ? 'Source & Licensing Registry' : 'Magwero a Maphunziro & Ufulu',
      introduction: isEn
        ? 'Official technical documentation citations and open-source licensing attributions for Softkhlome Academy.'
        : 'Magwero ovomerezeka ndi ufulu wa zolemba zathu pa Softkhlome Academy.'
    })
  }, [language, isEn, setStudyContext])
  const [filterType, setFilterType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredSources = useMemo(() => {
    return SOURCE_LICENSING_REGISTRY.filter((src) => {
      if (filterType === 'permitted' && !src.commercialReuseStatus.toLowerCase().includes('permitted')) {
        return false
      }
      if (filterType === 'research-only' && src.commercialReuseStatus.toLowerCase().includes('permitted')) {
        return false
      }
      if (!searchTerm.trim()) return true
      const q = searchTerm.toLowerCase()
      return (
        src.title.toLowerCase().includes(q) ||
        src.organisation.toLowerCase().includes(q) ||
        src.licenceName.toLowerCase().includes(q)
      )
    })
  }, [filterType, searchTerm])

  return (
    <>
      <Helmet>
        <title>Source &amp; Licensing Registry – Softkhlome Academy Malawi</title>
        <meta
          name="description"
          content="Complete copyright compliance, open-source documentation references, attribution notices, and original Chichewa authorship statement for Softkhlome Academy."
        />
        <link rel="canonical" href="https://softkhlome.vercel.app/learn/licensing" />
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        <AcademyNavigator />

        <section className="sk-page-hero py-5 overflow-hidden">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
              <span className="section-kicker sk-wrap-text mb-0">
                {isEn ? 'Copyright & Open-Source Attribution' : 'Kulemekeza Ufulu wa Zolemba (Copyright & Licensing)'}
              </span>
              <LanguageSwitch compact />
            </div>

            <div className="row g-4 align-items-center">
              <div className="col-lg-8 min-w-0">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h1 className="section-title mb-3">Source &amp; Licensing Registry</h1>
                  <p className="lead mb-4" style={{ maxWidth: '64ch' }}>
                    {LICENSING_POLICY_SUMMARY.originalAuthorshipDeclaration}
                  </p>
                </motion.div>
              </div>
              <div className="col-lg-4 d-flex justify-content-lg-end">
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                >
                  <SplitDiscMatrix rows={3} cols={5} size={22} gap={10} variant="on-cobalt" />
                </motion.div>
              </div>
            </div>

            <div className="pt-3 sk-cobalt-hairline-top">
              <strong style={{ color: '#7DD3FC' }}>Commercial Compliance Guarantee: </strong>
              <span style={{ color: 'rgba(255,255,255,0.88)' }}>
                {LICENSING_POLICY_SUMMARY.commercialComplianceStatement}
              </span>
              <div className="mt-2 tabular-nums" style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.75)' }}>
                Last Verified: {LICENSING_POLICY_SUMMARY.lastVerified} · Verified Technical Sources: {SOURCE_LICENSING_REGISTRY.length}
              </div>
            </div>
          </div>
        </section>

        <section className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-between gap-3 mb-4">
              <div className="segmented-control" role="tablist">
                <button
                  type="button"
                  onClick={() => setFilterType('all')}
                  className={`segmented-tab ${filterType === 'all' ? 'active' : ''}`}
                >
                  {isEn ? 'All' : 'Zonse'} ({SOURCE_LICENSING_REGISTRY.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType('permitted')}
                  className={`segmented-tab ${filterType === 'permitted' ? 'active' : ''}`}
                >
                  Permitted (CC / MIT / PSF / Open)
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType('research-only')}
                  className={`segmented-tab ${filterType === 'research-only' ? 'active' : ''}`}
                >
                  Research Reference Only (NC / Proprietary)
                </button>
              </div>

              <input
                type="search"
                className="form-control"
                style={{ maxWidth: '320px' }}
                placeholder={isEn ? 'Search source or licence...' : 'Fufuzani source kapena licence...'}
                aria-label={isEn ? 'Search source or licence' : 'Fufuzani source kapena licence'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="table-responsive sk-hairline-top sk-hairline-bottom">
              <table className="table align-middle mb-0" style={{ fontSize: '0.88rem' }}>
                <thead>
                  <tr>
                    <th>Source &amp; Publisher</th>
                    <th>Official Licence</th>
                    <th>Commercial &amp; Translation Status</th>
                    <th>Attribution &amp; Usage Note</th>
                    <th>Verified</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSources.map((src) => (
                    <tr key={src.id}>
                      <td>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontWeight: 700, color: 'var(--bs-link-color)' }}
                        >
                          {src.title}
                        </a>
                        <div style={{ fontSize: '0.78rem', color: 'var(--bs-secondary-color)' }}>{src.organisation}</div>
                      </td>
                      <td>
                        <div>{src.licenceName}</div>
                        <a
                          href={src.licenceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontSize: '0.76rem', color: 'var(--bs-link-color)' }}
                        >
                          View Licence Text &rarr;
                        </a>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{src.commercialReuseStatus}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--bs-secondary-color)' }}>
                          Translation: {src.translationPermission}
                        </div>
                      </td>
                      <td>
                        <div>{src.attributionRequirements}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--bs-secondary-color)', marginTop: '4px' }}>
                          {src.usageNote}
                        </div>
                      </td>
                      <td className="tabular-nums text-nowrap">{src.verifiedDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4">
              <Link to="/learn" className="btn btn-primary">
                <i className="bi bi-arrow-left"></i>
                <span>{isEn ? 'Back to Softkhlome Academy' : 'Bwererani ku Softkhlome Academy'}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default LicensingRegistry
