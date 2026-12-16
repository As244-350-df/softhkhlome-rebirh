import React from 'react'
import { motion } from 'framer-motion'

const prostheticHandImage = 'https://pixabay.com/get/g0dfa1e32f0851931190e59fc5f12d66f235b889492b45a8127a240c81d2149fa62d4b9b8409f5ba629aa81064d82d3b8_1920.jpg?longlived='

function AcademyHeroArtwork() {
  return (
    <motion.div
      className="position-relative mx-auto d-flex align-items-center justify-content-center"
      role="img"
      aria-label="A realistic robotic prosthetic hand, representing technology and engineering"
      initial={{ opacity: 0, y: 22, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
      style={{ width: '100%', maxWidth: '470px', minHeight: '340px', isolation: 'isolate' }}
    >
      <motion.img
        src={prostheticHandImage}
        alt=""
        aria-hidden="true"
        className="position-relative w-100 h-100"
        style={{
          maxHeight: '420px',
          objectFit: 'contain',
          mixBlendMode: 'multiply',
          filter: 'drop-shadow(0 22px 26px rgba(0, 12, 52, 0.25))',
          zIndex: 1
        }}
        initial={{ opacity: 0, x: 18, scale: 0.97 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
      />

      <span className="visually-hidden">Softkhlome Academy technology illustration</span>
    </motion.div>
  )
}

export default AcademyHeroArtwork
