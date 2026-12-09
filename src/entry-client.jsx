import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'

const rootEl = document.getElementById('root')

if (rootEl) {
  const hasServerRenderedDom = Array.from(rootEl.childNodes).some(
    (node) =>
      node.nodeType === Node.ELEMENT_NODE &&
      node.getAttribute('data-ssr-fallback') !== 'true'
  )

  const tree = (
    <StrictMode>
      <App />
    </StrictMode>
  )

  if (hasServerRenderedDom) {
    hydrateRoot(rootEl, tree)
  } else {
    createRoot(rootEl).render(tree)
  }
}
