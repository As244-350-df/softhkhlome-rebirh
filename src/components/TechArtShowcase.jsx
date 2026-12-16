import React from 'react'
import { motion } from 'framer-motion'
import { SplitDiscMatrix } from './GeometricMotif'

/**
 * Background-free transparent isometric & architectural tech art compositions.
 * Pure SVG planes and masked organic photographic portals with zero opaque boxes,
 * animated smoothly via GPU transforms and opacity.
 */

export function HeroTechSculpture() {
  return (
    <motion.div
      aria-hidden="true"
      className="position-relative mx-auto"
      style={{ width: '100%', maxWidth: '460px', aspectRatio: '1.08 / 1' }}
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
    >
      {/* Back orbit geometry (background-free SVG rings) */}
      <motion.svg
        viewBox="0 0 460 420"
        className="w-100 h-100"
        fill="none"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="skHeroGlassA" x1="60" y1="60" x2="380" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#004CF6" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#021B6B" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="skHeroGlassB" x1="180" y1="120" x2="410" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#004CF6" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="skHeroBeam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Subtle geometric orbital rings */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '230px', originY: '210px' }}
        >
          <circle
            cx="230"
            cy="210"
            r="176"
            stroke="rgba(125, 211, 252, 0.24)"
            strokeWidth="1.25"
            strokeDasharray="6 10"
          />
          <circle cx="406" cy="210" r="4.5" fill="#7DD3FC" />
          <circle cx="54" cy="210" r="3.5" fill="#FF5A36" />
        </motion.g>

        <circle
          cx="230"
          cy="210"
          r="134"
          stroke="rgba(255, 255, 255, 0.14)"
          strokeWidth="1"
        />

        {/* Layer 1: Isometric Translucent Browser / Web Architecture Plane */}
        <motion.g
          animate={{ y: [-5, 5] }}
          transition={{ duration: 4.8, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        >
          <g transform="translate(56, 62)">
            <rect
              x="0"
              y="0"
              width="276"
              height="196"
              rx="14"
              fill="url(#skHeroGlassA)"
              stroke="rgba(255, 255, 255, 0.5)"
              strokeWidth="1.4"
            />
            {/* Top window line & minimalist dots */}
            <line x1="0" y1="32" x2="276" y2="32" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <circle cx="18" cy="16" r="4" fill="#FF5A36" />
            <circle cx="32" cy="16" r="4" fill="#7DD3FC" />
            <circle cx="46" cy="16" r="4" fill="rgba(255,255,255,0.45)" />

            {/* Clean abstract code & layout wireframes (zero unreadable text) */}
            <rect x="20" y="50" width="96" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.82" />
            <rect x="20" y="68" width="142" height="6" rx="3" fill="#7DD3FC" fillOpacity="0.72" />
            <rect x="20" y="84" width="76" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
            <rect x="106" y="84" width="84" height="6" rx="3" fill="#FF5A36" fillOpacity="0.88" />
            <rect x="34" y="102" width="128" height="6" rx="3" fill="rgba(255,255,255,0.38)" />
            <rect x="34" y="118" width="94" height="6" rx="3" fill="#7DD3FC" fillOpacity="0.58" />
            <rect x="20" y="138" width="66" height="22" rx="6" fill="#FF5A36" />
            <rect x="96" y="138" width="82" height="22" rx="6" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />

            {/* Wireframe geometric disc emblem inside canvas */}
            <circle cx="228" cy="112" r="28" fill="none" stroke="rgba(125,211,252,0.55)" strokeWidth="1.5" />
            <path d="M228 84 A28 28 0 0 1 256 112 L228 112 Z" fill="#7DD3FC" fillOpacity="0.42" />
          </g>
        </motion.g>

        {/* Layer 2: Floating Mobile UI Frame (Independent Counter-Drift) */}
        <motion.g
          animate={{ y: [6, -6] }}
          transition={{ duration: 4.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        >
          <g transform="translate(278, 134)">
            <rect
              x="0"
              y="0"
              width="126"
              height="216"
              rx="18"
              fill="url(#skHeroGlassB)"
              stroke="rgba(255, 255, 255, 0.72)"
              strokeWidth="1.6"
            />
            <rect x="44" y="11" width="38" height="4" rx="2" fill="rgba(255,255,255,0.55)" />
            <rect x="16" y="34" width="94" height="54" rx="8" fill="#004CF6" fillOpacity="0.65" stroke="rgba(125,211,252,0.6)" strokeWidth="1" />
            {/* Mini mountain/wave graph vector */}
            <polyline
              points="24,74 44,58 62,67 84,46 102,56"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="84" cy="46" r="4" fill="#FF5A36" />

            <rect x="16" y="102" width="94" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
            <rect x="16" y="118" width="68" height="6" rx="3" fill="rgba(255,255,255,0.48)" />
            <rect x="16" y="138" width="42" height="42" rx="8" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" />
            <rect x="66" y="138" width="44" height="42" rx="8" fill="rgba(125,211,252,0.22)" stroke="rgba(125,211,252,0.55)" />
            <circle cx="37" cy="159" r="9" stroke="#FF5A36" strokeWidth="2" fill="none" />
            <path d="M80 159 L86 165 L98 152" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </motion.g>

        {/* Layer 3: Floating Background-Free Vector Code Brackets & API Constellation */}
        <motion.g
          animate={{ y: [-4, 6] }}
          transition={{ duration: 3.8, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        >
          {/* Crisp SVG Angle Brackets </> */}
          <g transform="translate(36, 294)">
            <path d="M26 8 L8 22 L26 36" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M46 6 L34 38" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M56 8 L74 22 L56 36" stroke="#FF5A36" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Connecting vector signal path */}
          <path
            d="M122 316 C178 338, 224 316, 266 286"
            stroke="url(#skHeroBeam)"
            strokeWidth="1.6"
            strokeDasharray="5 5"
          />
          <circle cx="122" cy="316" r="4" fill="#7DD3FC" />
          <circle cx="195" cy="322" r="5" fill="#004CF6" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="266" cy="286" r="4" fill="#FFFFFF" />
        </motion.g>
      </motion.svg>
    </motion.div>
  )
}

/**
 * Artistic editorial frame + background-free floating tech vectors
 * for Softkhlome Academy main hero (LearnHome).
 */
export function AcademyHeroArt({ imageSrc, imageAlt }) {
  return (
    <motion.div
      className="position-relative mx-auto"
      style={{ width: '100%', maxWidth: '470px', padding: '1.25rem 0.75rem' }}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
    >
      {/* Background SplitDiscMatrix floating accent (top-left behind artwork) */}
      <motion.div
        aria-hidden="true"
        className="position-absolute"
        style={{ top: '0px', left: '-6px', zIndex: 0, opacity: 0.85 }}
        animate={{ y: [-4, 4] }}
        transition={{ duration: 5.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <SplitDiscMatrix rows={3} cols={4} size={17} gap={8} variant="on-cobalt" />
      </motion.div>

      {/* Architectural Orbital Ring behind portrait (zero rectangular background) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 360"
        className="position-absolute top-0 start-0 w-100 h-100"
        fill="none"
        style={{ zIndex: 0, pointerEvents: 'none', overflow: 'visible' }}
      >
        <circle cx="230" cy="182" r="168" stroke="rgba(125, 211, 252, 0.34)" strokeWidth="1.2" strokeDasharray="7 8" />
        <circle cx="230" cy="182" r="144" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1" />
      </svg>

      {/* Sculpted Organic Arch Photo Portal (Breaks free from standard box framing) */}
      <div
        className="position-relative mx-auto overflow-hidden"
        style={{
          zIndex: 1,
          width: '88%',
          aspectRatio: '1.08 / 1',
          borderRadius: '44% 56% 36% 64% / 48% 36% 64% 52%',
          boxShadow: '0 26px 56px -14px rgba(2, 16, 68, 0.58)',
          border: '2px solid rgba(255, 255, 255, 0.42)'
        }}
      >
        <motion.img
          src={imageSrc}
          alt={imageAlt}
          className="w-100 h-100"
          style={{ objectFit: 'cover', objectPosition: 'center 32%', display: 'block' }}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(195deg, rgba(0, 76, 246, 0.08) 0%, rgba(2, 27, 107, 0.38) 100%)',
            pointerEvents: 'none'
          }}
        />
      </div>

      {/* Floating Transparent Foreground Tech Motif: Bottom-Left Isometric Syntax Glyph */}
      <motion.div
        aria-hidden="true"
        className="position-absolute"
        style={{ bottom: '6px', left: '4px', zIndex: 2, width: '132px', pointerEvents: 'none' }}
        animate={{ y: [5, -5] }}
        transition={{ duration: 4.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 150 96" fill="none" className="w-100">
          <rect
            x="4"
            y="8"
            width="140"
            height="78"
            rx="14"
            fill="rgba(6, 15, 48, 0.62)"
            stroke="rgba(125, 211, 252, 0.72)"
            strokeWidth="1.5"
          />
          <path d="M30 34 L18 46 L30 58" stroke="#7DD3FC" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 32 L38 60" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M54 34 L66 46 L54 58" stroke="#FF5A36" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="80" y="36" width="46" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="80" y="50" width="32" height="5" rx="2.5" fill="#7DD3FC" fillOpacity="0.8" />
        </svg>
      </motion.div>

      {/* Floating Transparent Node Emblem: Top-Right */}
      <motion.div
        aria-hidden="true"
        className="position-absolute"
        style={{ top: '22px', right: '6px', zIndex: 2, width: '64px', pointerEvents: 'none' }}
        animate={{ y: [-6, 4], rotate: [-2, 3] }}
        transition={{ duration: 4.9, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 72 72" fill="none" className="w-100">
          <circle cx="36" cy="36" r="28" fill="rgba(0, 76, 246, 0.45)" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
          <path d="M36 16 L50 25 L50 47 L36 56 L22 47 L22 25 Z" stroke="#7DD3FC" strokeWidth="2.2" fill="none" />
          <circle cx="36" cy="36" r="6" fill="#FF5A36" />
        </svg>
      </motion.div>
    </motion.div>
  )
}

/**
 * Track-specific background-free isometric tech artwork for LearnCategory heroes.
 */
export function TrackHeroArt({ trackSlug, photoSrc, photoAlt }) {
  return (
    <motion.div
      className="position-relative mx-auto"
      style={{ width: '100%', maxWidth: '380px', aspectRatio: '1.15 / 1' }}
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
    >
      {trackSlug === 'computer-science' && photoSrc ? (
        <div className="position-relative w-100 h-100 d-flex align-items-center justify-content-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 360 300"
            className="position-absolute inset-0 w-100 h-100"
            fill="none"
            style={{ pointerEvents: 'none' }}
          >
            <circle cx="180" cy="150" r="134" stroke="rgba(125,211,252,0.34)" strokeWidth="1.4" strokeDasharray="6 7" />
            <circle cx="180" cy="150" r="108" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          </svg>
          <div
            className="overflow-hidden position-relative"
            style={{
              width: '76%',
              aspectRatio: '1.1 / 1',
              borderRadius: '38% 62% 54% 46% / 44% 48% 52% 56%',
              border: '2px solid rgba(255,255,255,0.48)',
              boxShadow: '0 22px 44px -14px rgba(2,16,68,0.5)'
            }}
          >
            <img
              src={photoSrc}
              alt={photoAlt || 'Computer science architecture and networks'}
              className="w-100 h-100"
              style={{ objectFit: 'cover', display: 'block' }}
            />
          </div>
          <motion.div
            aria-hidden="true"
            className="position-absolute"
            style={{ bottom: '8px', right: '14px', width: '76px' }}
            animate={{ y: [-4, 5] }}
            transition={{ duration: 4.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
          >
            <svg viewBox="0 0 80 80" fill="none" className="w-100">
              <rect x="18" y="18" width="44" height="44" rx="10" fill="rgba(6,15,48,0.72)" stroke="#7DD3FC" strokeWidth="2" />
              <rect x="29" y="29" width="22" height="22" rx="4" stroke="#FFFFFF" strokeWidth="1.8" />
              <circle cx="40" cy="40" r="4" fill="#FF5A36" />
              <line x1="28" y1="8" x2="28" y2="18" stroke="#7DD3FC" strokeWidth="2" />
              <line x1="52" y1="8" x2="52" y2="18" stroke="#7DD3FC" strokeWidth="2" />
              <line x1="28" y1="62" x2="28" y2="72" stroke="#7DD3FC" strokeWidth="2" />
              <line x1="52" y1="62" x2="52" y2="72" stroke="#7DD3FC" strokeWidth="2" />
            </svg>
          </motion.div>
        </div>
      ) : (
        <svg viewBox="0 0 380 320" fill="none" className="w-100 h-100" aria-hidden="true">
          {/* Shared subtle radial aura & orbit lines */}
          <circle cx="190" cy="160" r="138" stroke="rgba(125,211,252,0.22)" strokeWidth="1.2" strokeDasharray="5 8" />
          <circle cx="190" cy="160" r="98" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />

          {trackSlug === 'programming' && (
            <motion.g
              animate={{ y: [-5, 5] }}
              transition={{ duration: 4.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            >
              {/* Transparent terminal window + floating brackets */}
              <rect x="52" y="54" width="276" height="196" rx="16" fill="rgba(2,27,107,0.44)" stroke="rgba(255,255,255,0.58)" strokeWidth="1.5" />
              <line x1="52" y1="88" x2="328" y2="88" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
              <circle cx="74" cy="71" r="4.5" fill="#FF5A36" />
              <circle cx="90" cy="71" r="4.5" fill="#7DD3FC" />
              <circle cx="106" cy="71" r="4.5" fill="rgba(255,255,255,0.48)" />
              <path d="M84 126 L104 142 L84 158" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="122" y="138" width="128" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.9" />
              <rect x="84" y="176" width="174" height="7" rx="3.5" fill="#7DD3FC" fillOpacity="0.65" />
              <rect x="106" y="196" width="118" height="7" rx="3.5" fill="rgba(255,255,255,0.5)" />
              <rect x="234" y="196" width="48" height="7" rx="3.5" fill="#FF5A36" />
            </motion.g>
          )}

          {trackSlug === 'web-development' && (
            <motion.g
              animate={{ y: [-5, 5] }}
              transition={{ duration: 4.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            >
              {/* Layered transparent desktop & mobile responsive screens */}
              <rect x="44" y="48" width="248" height="178" rx="14" fill="rgba(2,27,107,0.42)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
              <rect x="64" y="84" width="112" height="58" rx="8" fill="rgba(125,211,252,0.2)" stroke="#7DD3FC" strokeWidth="1.2" />
              <rect x="64" y="156" width="142" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.82" />
              <rect x="64" y="174" width="96" height="8" rx="4" fill="rgba(255,255,255,0.45)" />
              <rect x="232" y="102" width="104" height="174" rx="16" fill="rgba(0,76,246,0.52)" stroke="#FFFFFF" strokeWidth="1.6" />
              <rect x="248" y="128" width="72" height="44" rx="6" fill="rgba(125,211,252,0.28)" />
              <rect x="248" y="186" width="72" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
              <rect x="248" y="204" width="48" height="8" rx="4" fill="#FF5A36" />
              <circle cx="284" cy="252" r="9" stroke="#7DD3FC" strokeWidth="2" />
            </motion.g>
          )}

          {trackSlug === 'databases' && (
            <motion.g
              animate={{ y: [-5, 5] }}
              transition={{ duration: 4.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            >
              {/* Transparent isometric stacked database rings + relation nodes */}
              <ellipse cx="190" cy="86" rx="92" ry="30" fill="rgba(125,211,252,0.24)" stroke="#FFFFFF" strokeWidth="1.8" />
              <path d="M98 86 V142 C98 159 139 172 190 172 C241 172 282 159 282 142 V86" stroke="rgba(255,255,255,0.65)" strokeWidth="1.6" fill="rgba(2,27,107,0.34)" />
              <path d="M98 142 V198 C98 215 139 228 190 228 C241 228 282 215 282 198 V142" stroke="rgba(255,255,255,0.65)" strokeWidth="1.6" fill="rgba(0,76,246,0.32)" />
              <path d="M98 198 V246 C98 263 139 276 190 276 C241 276 282 263 282 246 V198" stroke="#7DD3FC" strokeWidth="1.8" fill="rgba(2,27,107,0.44)" />
              <circle cx="132" cy="126" r="5" fill="#FF5A36" />
              <circle cx="132" cy="182" r="5" fill="#7DD3FC" />
              <circle cx="132" cy="236" r="5" fill="#FFFFFF" />
            </motion.g>
          )}

          {trackSlug === 'computer-literacy' && (
            <motion.g
              animate={{ y: [-5, 5] }}
              transition={{ duration: 4.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            >
              {/* Transparent layered document & spreadsheet matrix planes */}
              <rect x="64" y="64" width="186" height="196" rx="14" fill="rgba(2,27,107,0.4)" stroke="rgba(255,255,255,0.58)" strokeWidth="1.5" />
              <rect x="86" y="92" width="66" height="10" rx="5" fill="#7DD3FC" />
              <rect x="86" y="116" width="142" height="7" rx="3.5" fill="rgba(255,255,255,0.75)" />
              <rect x="86" y="134" width="114" height="7" rx="3.5" fill="rgba(255,255,255,0.45)" />
              {/* Spreadsheet floating overlay */}
              <rect x="172" y="118" width="164" height="148" rx="14" fill="rgba(0,76,246,0.58)" stroke="#FFFFFF" strokeWidth="1.6" />
              <line x1="172" y1="154" x2="336" y2="154" stroke="rgba(255,255,255,0.3)" />
              <line x1="172" y1="190" x2="336" y2="190" stroke="rgba(255,255,255,0.3)" />
              <line x1="172" y1="226" x2="336" y2="226" stroke="rgba(255,255,255,0.3)" />
              <line x1="228" y1="118" x2="228" y2="266" stroke="rgba(255,255,255,0.3)" />
              <line x1="282" y1="118" x2="282" y2="266" stroke="rgba(255,255,255,0.3)" />
              <rect x="234" y="160" width="42" height="24" rx="4" fill="#FF5A36" fillOpacity="0.88" />
              <rect x="288" y="196" width="42" height="24" rx="4" fill="#7DD3FC" fillOpacity="0.72" />
            </motion.g>
          )}
        </svg>
      )}
    </motion.div>
  )
}

/**
 * Architectural radial completion & geometric orbit ring for Course / Module heroes.
 * Zero background box; clean SVG stroke arcs and floating accents over cobalt/obsidian.
 */
export function CourseOrbitMotif({ percent = 0, label = 'Course', sublabel = '' }) {
  const safePercent = Math.max(0, Math.min(100, Number(percent) || 0))
  const radius = 44
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (safePercent / 100) * circumference

  return (
    <motion.div
      aria-hidden="true"
      className="d-inline-flex align-items-center gap-3 position-relative"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
    >
      <div className="position-relative flex-shrink-0" style={{ width: '96px', height: '96px' }}>
        <svg viewBox="0 0 104 104" className="w-100 h-100" fill="none">
          <circle
            cx="52"
            cy="52"
            r={radius}
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="5"
          />
          <motion.circle
            cx="52"
            cy="52"
            r={radius}
            stroke={safePercent === 100 ? '#FF5A36' : '#7DD3FC'}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            transform="rotate(-90 52 52)"
          />
          <circle
            cx="52"
            cy="52"
            r="34"
            stroke="rgba(125, 211, 252, 0.24)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        </svg>
        <div
          className="position-absolute top-50 start-50 translate-middle text-center tabular-nums"
          style={{ color: '#FFFFFF', lineHeight: 1 }}
        >
          <span style={{ fontSize: '1.15rem', fontWeight: 800, display: 'block' }}>{safePercent}%</span>
        </div>
      </div>

      <div className="sk-wrap-text">
        <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7DD3FC' }}>
          {label}
        </div>
        {sublabel && (
          <div className="tabular-nums" style={{ fontSize: '0.88rem', fontWeight: 700, color: '#FFFFFF' }}>
            {sublabel}
          </div>
        )}
      </div>
    </motion.div>
  )
}

