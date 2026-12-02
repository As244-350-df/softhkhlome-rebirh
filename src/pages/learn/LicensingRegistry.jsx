import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyBreadcrumbs from '../../components/academy/AcademyBreadcrumbs'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import { LICENSING_POLICY_SUMMARY, SOURCE_LICENSING_REGISTRY } from '../../data/academy'

function LicensingRegistry() {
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
        <link rel="canonical" href="https://softkhlome.web.app/learn/licensing" />
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bg-canvas)' }}>
        <section className="py-5" style={{ backgroundColor: 'var(--bg-surface-alt)', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2">
              <AcademyBreadcrumbs
                items={[
                  { label: 'Home', to: '/' },
                  { label: 'Academy', to: '/learn' },
                  { label: 'Sources & Licensing Registry' }
                ]}
              />
              <LanguageSwitch compact />
            </div>

            <span className="section-kicker-orange">Kulemekeza Ufulu wa Zolemba (Copyright &amp; Licensing)</span>
            <h1 className="section-title mb-3">Source &amp; Licensing Registry</h1>
            <p className="lead mb-4" style={{ maxWidth: '68ch' }}>
              {LICENSING_POLICY_SUMMARY.originalAuthorshipDeclaration}
            </p>

            <div className="surface-card p-4">
              <strong style={{ color: 'var(--color-primary)' }}>Commercial Compliance Guarantee: </strong>
              <span style={{ color: 'var(--text-muted)' }}>
                {LICENSING_POLICY_SUMMARY.commercialComplianceStatement}
              </span>
              <div className="mt-2 tabular-nums" style={{ fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
                Last Verified: {LICENSING_POLICY_SUMMARY.lastVerified} · Verified Technical Sources: {SOURCE_LICENSING_REGISTRY.length}
              </div>
            </div>
          </div>
        </section>

        <section className="py-5">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
              <div className="segmented-control" role="tablist">
                <button
                  type="button"
                  onClick={() => setFilterType('all')}
                  className={`segmented-tab ${filterType === 'all' ? 'active' : ''}`}
                >
                  Zonse ({SOURCE_LICENSING_REGISTRY.length})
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
                placeholder="Fufuzani source kapena licence..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="surface-card overflow-hidden">
              <div className="table-responsive">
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
                            style={{ fontWeight: 700, color: 'var(--color-primary)' }}
                          >
                            {src.title}
                          </a>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>{src.organisation}</div>
                        </td>
                        <td>
                          <div>{src.licenceName}</div>
                          <a
                            href={src.licenceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontSize: '0.76rem', color: 'var(--color-primary)' }}
                          >
                            View Licence Text &rarr;
                          </a>
                        </td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{src.commercialReuseStatus}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                            Translation: {src.translationPermission}
                          </div>
                        </td>
                        <td>
                          <div>{src.attributionRequirements}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', marginTop: '4px' }}>
                            {src.usageNote}
                          </div>
                        </td>
                        <td className="tabular-nums text-nowrap">{src.verifiedDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-4">
              <Link to="/learn" className="btn btn-brand-primary">
                <i className="bi bi-arrow-left"></i>
                <span>Bwererani ku Softkhlome Academy</span>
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
