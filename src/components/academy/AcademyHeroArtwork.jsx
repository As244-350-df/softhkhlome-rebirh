import React, { useState } from 'react'
import { motion } from 'framer-motion'
import robotHumanHandsImg from '../../assets/images/academy_robot_human_hands_1797420192045.jpg'

/**
 * Background-free artistic Academy hero illustration:
 * A robotic hand touching a human hand with luminous sky-blue & coral light particles,
 * rendered with mix-blend-mode: screen and radial edge feathering so the pitch-black
 * backdrop vanishes completely over both Electric Cobalt (light) and Deep Obsidian (dark).
 */
function AcademyHeroArtwork() {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <motion.div
      className="position-relative mx-auto d-flex align-items-center justify-content-center"
      role="img"
      aria-label="Artistic illustration of a robotic hand touching a human hand with electric light sparks"
      initial={{ opacity: 0, y: 20, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      style={{ width: '100%', maxWidth: '480px', aspectRatio: '1.05 / 1' }}
    >
      {/* Subtle geometric orbit lines floating behind the hands (no box/frame) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 440"
        className="position-absolute top-0 start-0 w-100 h-100"
        fill="none"
        style={{ pointerEvents: 'none', overflow: 'visible' }}
      >
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '230px', originY: '220px' }}
        >
          <circle
            cx="230"
            cy="220"
            r="176"
            stroke="rgba(125, 211, 252, 0.26)"
            strokeWidth="1.2"
            strokeDasharray="6 10"
          />
          <circle cx="406" cy="220" r="4" fill="#7DD3FC" />
          <circle cx="54" cy="220" r="3.5" fill="#FF5A36" />
        </motion.g>
        <circle
          cx="230"
          cy="220"
          r="128"
          stroke="rgba(255, 255, 255, 0.14)"
          strokeWidth="1"
        />
      </svg>

      {!imgFailed ? (
        <motion.div
          className="position-relative w-100 h-100 d-flex align-items-center justify-content-center"
          animate={{ y: [-5, 5] }}
          transition={{ duration: 4.8, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
          style={{ mixBlendMode: 'screen' }}
        >
          <img
            src={robotHumanHandsImg}
            alt="Robotic hand reaching to touch a human hand with electric light sparks"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-100 h-100"
            style={{
              maxHeight: '440px',
              scale: 3,
              transform: 'rotate(-19deg)',
              objectFit: 'contain',
              mixBlendMode: 'screen',
              WebkitMaskImage:
                'radial-gradient(ellipse 84% 82% at 50% 50%, #000000 58%, rgba(0, 0, 0, 0.65) 78%, transparent 96%)',
              maskImage:
                'radial-gradient(ellipse 84% 82% at 50% 50%, #000000 58%, rgba(0, 0, 0, 0.65) 78%, transparent 96%)',
              pointerEvents: 'none'
            }}
          />
        </motion.div>
      ) : (
        <svg
          viewBox="0 0 360 300"
          fill="none"
          aria-hidden="true"
          className="w-100 h-100"
          style={{ maxHeight: '340px' }}
        >
          <circle cx="180" cy="150" r="38" fill="rgba(125, 211, 252, 0.25)" />
          <circle cx="180" cy="150" r="14" fill="#FF5A36" />
          <path
            d="M36 184 C88 176, 128 156, 168 150"
            stroke="#FFFFFF"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M324 126 C272 134, 232 144, 192 150"
            stroke="#7DD3FC"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="10 6"
          />
        </svg>
      )}
    </motion.div>
  )
}

export default AcademyHeroArtwork
