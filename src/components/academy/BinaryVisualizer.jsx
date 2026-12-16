import React, { useState } from 'react'

function BinaryVisualizer() {
  const [decimalValue, setDecimalValue] = useState(65)
  const [textInput, setTextInput] = useState('MW')

  const safeNum = Math.max(0, Math.min(255, Number.isNaN(Number(decimalValue)) ? 0 : Number(decimalValue)))
  const binaryStr = safeNum.toString(2).padStart(8, '0')
  const hexStr = '0x' + safeNum.toString(16).toUpperCase().padStart(2, '0')

  const toggleBit = (bitIndexFromLeft) => {
    const bitPower = 7 - bitIndexFromLeft
    const mask = 1 << bitPower
    setDecimalValue((prev) => prev ^ mask)
  }

  return (
    <section className="sk-lesson-section-accent my-4" aria-labelledby="binary-sim-title">
      <span className="section-kicker mb-1">Interactive Lab</span>
      <h3 id="binary-sim-title" className="mb-2" style={{ fontSize: '1.2rem', fontWeight: 800 }}>
        8-Bit Binary, Hexadecimal &amp; ASCII Visualizer
      </h3>
      <p className="mb-4" style={{ fontSize: '0.9rem', color: 'var(--bs-secondary-color)' }}>
        Dinani pa bit iliyonse (0 kapena 1) kuti muone mmene nambala ya Decimal, Hexadecimal, ndi ASCII zimasinthira pa CPU.
      </p>

      {/* Interactive 8-bit switches in responsive grid (zero overflow at 320px) */}
      <div
        className="mb-4"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(56px, 1fr))',
          gap: '0.5rem'
        }}
      >
        {[128, 64, 32, 16, 8, 4, 2, 1].map((weight, idx) => {
          const isOn = binaryStr[idx] === '1'
          return (
            <button
              key={weight}
              type="button"
              onClick={() => toggleBit(idx)}
              className="p-2 rounded-3 d-flex flex-column align-items-center"
              style={{
                border: `1px solid ${isOn ? 'var(--bs-primary)' : 'var(--bs-border-color)'}`,
                backgroundColor: isOn ? 'var(--bs-primary)' : 'var(--bs-body-bg)',
                color: isOn ? '#ffffff' : 'var(--bs-body-color)',
                cursor: 'pointer'
              }}
            >
              <span className="tabular-nums" style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                {binaryStr[idx]}
              </span>
              <span className="tabular-nums" style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                {weight}
              </span>
            </button>
          )
        })}
      </div>

      {/* Live readout in open ruled columns */}
      <div className="row g-0 sk-hairline-top sk-hairline-bottom mb-4">
        <div className="col-md-4 sk-ruled-col">
          <label htmlFor="decimal-input" className="form-label mb-1">Decimal (Base 10)</label>
          <input
            id="decimal-input"
            type="number"
            min="0"
            max="255"
            value={safeNum}
            onChange={(e) => setDecimalValue(Math.max(0, Math.min(255, Number(e.target.value) || 0)))}
            className="form-control tabular-nums"
          />
        </div>
        <div className="col-md-4 sk-ruled-col">
          <div style={{ fontSize: '0.8rem', color: 'var(--bs-secondary-color)', fontWeight: 700 }}>Hexadecimal (Base 16)</div>
          <div className="tabular-nums mt-2" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--bs-link-color)' }}>
            {hexStr}
          </div>
        </div>
        <div className="col-md-4 sk-ruled-col">
          <div style={{ fontSize: '0.8rem', color: 'var(--bs-secondary-color)', fontWeight: 700 }}>ASCII Character</div>
          <div className="mt-2" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--brand-accent)' }}>
            {safeNum >= 32 && safeNum <= 126 ? String.fromCharCode(safeNum) : '(Control Char)'}
          </div>
        </div>
      </div>

      {/* Text to Binary converter */}
      <div>
        <label htmlFor="ascii-word" className="form-label">Sinthani Mawu kukhala Binary (ASCII Bytes)</label>
        <input
          id="ascii-word"
          type="text"
          maxLength={24}
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          className="form-control mb-2"
          placeholder="Lembani mawu monga Malawi..."
        />
        <div style={{ fontFamily: 'monospace', fontSize: '0.84rem', color: 'var(--bs-body-color)', wordBreak: 'break-all' }}>
          {textInput
            .split('')
            .map((ch) => `${ch}: ${ch.charCodeAt(0).toString(2).padStart(8, '0')}`)
            .join(' | ')}
        </div>
      </div>
    </section>
  )
}

export default BinaryVisualizer
