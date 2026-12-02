import React from 'react'
import { Link } from 'react-router-dom'

function AcademyBreadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol
        className="d-flex flex-wrap align-items-center gap-2 list-unstyled mb-0"
        style={{ fontSize: '0.86rem', color: 'var(--text-subtle)' }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <li key={item.label + idx} className="d-inline-flex align-items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {isLast || !item.to ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  style={{ color: isLast ? 'var(--text-main)' : 'var(--text-subtle)', fontWeight: isLast ? 600 : 400 }}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="text-decoration-none"
                  style={{ color: 'var(--color-primary)', fontWeight: 500 }}
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default AcademyBreadcrumbs
