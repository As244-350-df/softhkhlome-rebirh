import React, { useState } from 'react'

/**
 * Interactive visual diagrams & flow figures explaining programming, web, database,
 * computer science, and office concepts gently for complete beginners in English & Chichewa.
 */

function DiagramShell({ title, subtitle, badge, children }) {
  return (
    <div
      className="rounded-3 p-3 p-md-4 mt-3"
      style={{
        backgroundColor: 'var(--bg-surface-soft)',
        border: '1px solid var(--border-subtle)'
      }}
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary)', letterSpacing: '0.03em' }}>
            {badge}
          </div>
          <h4 className="mb-0" style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--text-main)' }}>
            {title}
          </h4>
        </div>
        {subtitle && (
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {subtitle}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

function FlowArrow({ active = false }) {
  return (
    <div className="d-flex align-items-center justify-content-center py-1 px-1" aria-hidden="true">
      <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
        <path
          d="M2 10H24M24 10L18 4M24 10L18 16"
          stroke={active ? '#FF5A36' : 'var(--color-primary)'}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

function WhatIsIntroDiagram({ data, isEn }) {
  const scenarios = isEn
    ? [
        {
          id: 'hello',
          label: '1. Print Greeting',
          input: `Your idea: "Say hello to a student"`,
          tool: `Instruction written in ${data.courseName}`,
          output: `Screen displays: Hello! Welcome to ${data.courseName}`
        },
        {
          id: 'calc',
          label: '2. Quick Math',
          input: `Two item prices: 2,500 + 1,500 MWK`,
          tool: `${data.courseName} processes the rule`,
          output: `Instant exact total: 4,000 MWK`
        },
        {
          id: 'app',
          label: '3. Real Project',
          input: `School attendance or shop orders`,
          tool: `${data.courseName} organizes & stores it`,
          output: `Clean report, website, or working app`
        }
      ]
    : [
        {
          id: 'hello',
          label: '1. Uthenga Woyamba',
          input: `Maganizo anu: "Patsani moni wophunzira"`,
          tool: `Lamulo lolembedwa mu ${data.courseName}`,
          output: `Pa screen paoneka: Moni! Takulandirani`
        },
        {
          id: 'calc',
          label: '2. Kuwerengera',
          input: `Mitengo iwiri: 2,500 + 1,500 MWK`,
          tool: `${data.courseName} ikuwonjezera mwachangu`,
          output: `Mtengo wonse: 4,000 MWK`
        },
        {
          id: 'app',
          label: '3. Ntchito Yeniyeni',
          input: `Deta ya pasukulu kapena sitolo`,
          tool: `${data.courseName} imakonza mwadongosolo`,
          output: `Lipoti loyera kapena webusayiti yogwira ntchito`
        }
      ]

  const [activeId, setActiveId] = useState('hello')
  const current = scenarios.find((s) => s.id === activeId) || scenarios[0]

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-3">
        {scenarios.map((sc) => {
          const active = sc.id === activeId
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => setActiveId(sc.id)}
              className={`btn btn-sm ${active ? 'btn-primary' : 'btn-brand-outline'}`}
              style={{ minHeight: '32px', fontSize: '0.8rem' }}
            >
              {sc.label}
            </button>
          )
        })}
      </div>

      <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center gap-2">
        <div
          className="p-3 rounded-3 flex-fill"
          style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--bs-border-color)' }}
        >
          <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-subtle)' }}>
            {isEn ? 'STEP 1 · YOUR IDEA (INPUT)' : 'SITEPE 1 · MAGANIZO ANU (INPUT)'}
          </div>
          <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.92rem' }} className="mt-1">
            {current.input}
          </div>
        </div>

        <FlowArrow active />

        <div
          className="p-3 rounded-3 flex-fill"
          style={{
            backgroundColor: '#004CF6',
            color: '#FFFFFF',
            border: '1px solid #0039B8'
          }}
        >
          <div style={{ fontSize: '0.73rem', fontWeight: 700, opacity: 0.9 }}>
            {isEn ? 'STEP 2 · TOOL AT WORK' : 'SITEPE 2 · CHIDA CHIKUGWIRA NTCHITO'}
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#FFFFFF' }} className="mt-1">
            {current.tool}
          </div>
        </div>

        <FlowArrow active />

        <div
          className="p-3 rounded-3 flex-fill"
          style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--border-accent)' }}
        >
          <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--color-accent)' }}>
            {isEn ? 'STEP 3 · RESULT (OUTPUT)' : 'SITEPE 3 · ZOTSATIRA (OUTPUT)'}
          </div>
          <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.92rem' }} className="mt-1">
            {current.output}
          </div>
        </div>
      </div>
    </div>
  )
}

function VariablesBoxDiagram({ isEn }) {
  const [price, setPrice] = useState(2500)
  const [isMember, setIsMember] = useState(true)
  const [selectedBox, setSelectedBox] = useState('name')

  const boxes = [
    {
      id: 'name',
      label: 'student_name',
      value: '"Tadala"',
      type: 'String (Text)',
      noteEn: 'Quotes wrap text so the computer knows it is words, not math.',
      noteNy: 'Ma quotes amasonyeza kuti ichi ndi cholembedwa (mawu), osati nambala.'
    },
    {
      id: 'price',
      label: 'bag_price',
      value: String(price),
      type: 'Number (Integer)',
      noteEn: 'Numbers have NO quotes so you can add, subtract, or multiply them.',
      noteNy: 'Manambala alibe quotes kuti muthe kuwerengera nawo mosavuta.'
    },
    {
      id: 'member',
      label: 'is_paid',
      value: String(isMember),
      type: 'Boolean (Yes/No)',
      noteEn: 'Only two possible states: true (Yes) or false (No).',
      noteNy: 'Imakhala ndi mayankho awiri okha: true (Inde) kapena false (Ayi).'
    }
  ]

  const current = boxes.find((b) => b.id === selectedBox) || boxes[0]

  return (
    <div>
      <div className="row g-2 mb-3">
        {boxes.map((box) => {
          const active = box.id === selectedBox
          return (
            <div key={box.id} className="col-md-4">
              <button
                type="button"
                onClick={() => setSelectedBox(box.id)}
                className="w-100 text-start p-3 rounded-3"
                style={{
                  backgroundColor: 'var(--bs-secondary-bg)',
                  border: active ? '2px solid var(--color-primary)' : '1px solid var(--bs-border-color)',
                  cursor: 'pointer'
                }}
              >
                <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-subtle)' }}>
                  {isEn ? 'BOX LABEL' : 'DZINA LA BOKOSI'}
                </div>
                <code style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                  {box.label}
                </code>
                <div
                  className="mt-2 p-2 rounded-2 text-center tabular-nums"
                  style={{
                    backgroundColor: 'var(--bg-surface-soft)',
                    border: '1px dashed var(--border-strong)',
                    fontWeight: 800,
                    fontSize: '1.05rem',
                    color: 'var(--text-main)'
                  }}
                >
                  {box.value}
                </div>
                <div className="mt-1" style={{ fontSize: '0.75rem', color: 'var(--color-accent)', fontWeight: 700 }}>
                  {box.type}
                </div>
              </button>
            </div>
          )
        })}
      </div>

      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 p-3 rounded-3" style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--bs-border-color)' }}>
        <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text-main)' }}>{current.label}:</strong> {isEn ? current.noteEn : current.noteNy}
        </div>
        <div className="d-flex gap-2">
          <button
            type="button"
            onClick={() => { setPrice((p) => p + 500); setSelectedBox('price') }}
            className="btn btn-sm btn-brand-outline"
            style={{ minHeight: '30px', fontSize: '0.78rem' }}
          >
            {isEn ? 'Update bag_price (+500)' : 'Onjezani bag_price (+500)'}
          </button>
          <button
            type="button"
            onClick={() => { setIsMember((m) => !m); setSelectedBox('member') }}
            className="btn btn-sm btn-brand-outline"
            style={{ minHeight: '30px', fontSize: '0.78rem' }}
          >
            {isEn ? 'Flip True/False' : 'Sinthani True/False'}
          </button>
        </div>
      </div>
    </div>
  )
}

function StringSliceDiagram({ word = 'LILONGWE', isEn }) {
  const [start, setStart] = useState(0)
  const [end, setEnd] = useState(4)
  const chars = word.split('')
  const sliced = word.slice(start, end)

  return (
    <div>
      <div className="d-flex flex-wrap gap-1 mb-3">
        {chars.map((ch, idx) => {
          const inRange = idx >= start && idx < end
          return (
            <div
              key={idx}
              className="text-center rounded-2 p-2 tabular-nums"
              style={{
                minWidth: '46px',
                backgroundColor: inRange ? '#004CF6' : 'var(--bs-secondary-bg)',
                color: inRange ? '#FFFFFF' : 'var(--text-main)',
                border: inRange ? '1px solid #0039B8' : '1px solid var(--bs-border-color)',
                transition: 'all 150ms ease'
              }}
            >
              <div style={{ fontSize: '0.68rem', opacity: 0.78 }}>{idx}</div>
              <div style={{ fontSize: '1.08rem', fontWeight: 800 }}>{ch}</div>
            </div>
          )
        })}
      </div>

      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 p-3 rounded-3" style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--bs-border-color)' }}>
        <div style={{ fontSize: '0.9rem' }}>
          <code>text[{start}:{end}]</code>{' '}
          <span style={{ color: 'var(--text-muted)' }}>=</span>{' '}
          <strong style={{ color: 'var(--color-accent)' }}>"{sliced}"</strong>
          <span className="ms-2" style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
            {isEn ? '(Starts at index ' + start + ', stops right BEFORE ' + end + ')' : '(Imayamba pa ' + start + ', imayima ISANAYANDE pa ' + end + ')'}
          </span>
        </div>
        <div className="d-flex gap-1">
          {[
            [0, 4],
            [2, 6],
            [0, 8],
            [4, 8]
          ].map(([s, e]) => (
            <button
              key={`${s}-${e}`}
              type="button"
              onClick={() => { setStart(s); setEnd(e) }}
              className={`btn btn-sm tabular-nums ${start === s && end === e ? 'btn-primary' : 'btn-brand-outline'}`}
              style={{ minHeight: '28px', fontSize: '0.76rem', padding: '0.2rem 0.55rem' }}
            >
              [{s}:{e}]
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function ControlFlowDiagram({ isEn }) {
  const [score, setScore] = useState(82)
  const passed = score >= 50

  return (
    <div>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-main)' }}>
          {isEn ? 'Test input:' : 'Yesani nambala:'}
        </span>
        <button
          type="button"
          onClick={() => setScore(82)}
          className={`btn btn-sm ${score === 82 ? 'btn-primary' : 'btn-brand-outline'}`}
          style={{ minHeight: '30px', fontSize: '0.78rem' }}
        >
          score = 82 (True)
        </button>
        <button
          type="button"
          onClick={() => setScore(38)}
          className={`btn btn-sm ${score === 38 ? 'btn-accent' : 'btn-brand-outline'}`}
          style={{ minHeight: '30px', fontSize: '0.78rem' }}
        >
          score = 38 (False)
        </button>
      </div>

      <div className="row g-2 align-items-center">
        <div className="col-md-4">
          <div className="p-3 rounded-3 text-center" style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--color-primary)' }}>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              {isEn ? 'CONDITION CHECK' : 'FUNSO LOYEREKEZA'}
            </div>
            <code style={{ fontSize: '0.96rem', fontWeight: 800 }}>score ({score}) &gt;= 50 ?</code>
            <div className="mt-1 tabular-nums" style={{ fontSize: '0.82rem', fontWeight: 700, color: passed ? 'var(--color-primary)' : 'var(--color-accent)' }}>
              {passed ? (isEn ? 'YES -> True' : 'INDE -> True') : (isEn ? 'NO -> False' : 'AYI -> False')}
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="p-3 rounded-3"
            style={{
              backgroundColor: passed ? '#004CF6' : 'var(--bs-secondary-bg)',
              color: passed ? '#FFFFFF' : 'var(--text-muted)',
              border: passed ? '1px solid #0039B8' : '1px solid var(--bs-border-color)',
              opacity: passed ? 1 : 0.55
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 700 }}>IF TRUE BRANCH</div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
              {isEn ? 'Print: "Pass! Great job."' : 'Tulutsani: "Mwapambana!"'}
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="p-3 rounded-3"
            style={{
              backgroundColor: !passed ? '#FF5A36' : 'var(--bs-secondary-bg)',
              color: !passed ? '#FFFFFF' : 'var(--text-muted)',
              border: !passed ? '1px solid #E04422' : '1px solid var(--bs-border-color)',
              opacity: !passed ? 1 : 0.55
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 700 }}>ELSE FALSE BRANCH</div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
              {isEn ? 'Print: "Keep practicing!"' : 'Tulutsani: "Yesaninso!"'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function LoopStepperDiagram({ isEn }) {
  const items = ['Chisomo', 'Tadala', 'Mphatso', 'Kondwani']
  const [stepIdx, setStepIdx] = useState(0)
  const finished = stepIdx >= items.length

  return (
    <div>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-main)' }}>
          {finished
            ? isEn ? 'Loop finished! All 4 items visited cleanly.' : 'Loop yatha! Mayina onse 4 awerengedwa.'
            : isEn ? `Round ${stepIdx + 1}: Printing "${items[stepIdx]}"` : `Ulendo ${stepIdx + 1}: Ikutulutsa "${items[stepIdx]}"`}
        </div>
        <div className="d-flex gap-2">
          <button
            type="button"
            onClick={() => setStepIdx((s) => (s >= items.length ? 0 : s + 1))}
            className="btn btn-sm btn-accent"
            style={{ minHeight: '30px', fontSize: '0.78rem' }}
          >
            {finished ? (isEn ? 'Restart Loop' : 'Yambaninso') : (isEn ? 'Next Iteration ->' : 'Ulendo Wotsatira ->')}
          </button>
        </div>
      </div>

      <div className="row g-2">
        {items.map((name, idx) => {
          const active = idx === stepIdx
          const done = idx < stepIdx
          return (
            <div key={name} className="col-6 col-md-3">
              <div
                className="p-2 px-3 rounded-3 text-center"
                style={{
                  backgroundColor: active ? '#004CF6' : 'var(--bs-secondary-bg)',
                  color: active ? '#FFFFFF' : done ? 'var(--color-primary)' : 'var(--text-muted)',
                  border: active ? '1px solid #0039B8' : done ? '1px solid var(--border-accent)' : '1px solid var(--bs-border-color)'
                }}
              >
                <div className="tabular-nums" style={{ fontSize: '0.72rem', opacity: 0.8 }}>
                  #{idx + 1} {done ? '✓' : active ? '●' : ''}
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{name}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function FunctionMachineDiagram({ isEn }) {
  const [qty, setQty] = useState(2)
  const unitPrice = 1500
  const result = qty * unitPrice

  return (
    <div>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>
          {isEn ? 'Pass input:' : 'Tumizani input:'}
        </span>
        {[1, 2, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setQty(n)}
            className={`btn btn-sm tabular-nums ${qty === n ? 'btn-primary' : 'btn-brand-outline'}`}
            style={{ minHeight: '30px', fontSize: '0.78rem' }}
          >
            calcTotal({n})
          </button>
        ))}
      </div>

      <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center gap-2">
        <div className="p-3 rounded-3 flex-fill" style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--bs-border-color)' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-subtle)' }}>INPUT (PARAMETER)</div>
          <code style={{ fontWeight: 800, fontSize: '0.95rem' }}>qty = {qty}</code>
        </div>

        <FlowArrow active />

        <div className="p-3 rounded-3 flex-fill" style={{ backgroundColor: '#004CF6', color: '#FFFFFF' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, opacity: 0.9 }}>FUNCTION MACHINE</div>
          <code style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '0.9rem' }}>return {qty} * 1500</code>
        </div>

        <FlowArrow active />

        <div className="p-3 rounded-3 flex-fill" style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--border-accent)' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-accent)' }}>RETURN OUTPUT</div>
          <strong className="tabular-nums" style={{ fontSize: '1rem', color: 'var(--text-main)' }}>
            MWK {result.toLocaleString()}
          </strong>
        </div>
      </div>
    </div>
  )
}

function CollectionsDiagram({ isEn }) {
  const [mode, setMode] = useState('list')
  const listItems = ['Lilongwe', 'Blantyre', 'Mzuzu', 'Zomba']
  const dictItems = [
    ['name', '"Tadala"'],
    ['city', '"Zomba"'],
    ['score', '91']
  ]

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          onClick={() => setMode('list')}
          className={`btn btn-sm ${mode === 'list' ? 'btn-primary' : 'btn-brand-outline'}`}
          style={{ minHeight: '30px', fontSize: '0.78rem' }}
        >
          {isEn ? 'List / Array [0, 1, 2]' : 'List / Array (Manambala [0, 1, 2])'}
        </button>
        <button
          type="button"
          onClick={() => setMode('dict')}
          className={`btn btn-sm ${mode === 'dict' ? 'btn-primary' : 'btn-brand-outline'}`}
          style={{ minHeight: '30px', fontSize: '0.78rem' }}
        >
          {isEn ? 'Dictionary / Map {key: value}' : 'Dictionary / Map {dzina: mtengo}'}
        </button>
      </div>

      {mode === 'list' ? (
        <div className="row g-2">
          {listItems.map((city, idx) => (
            <div key={city} className="col-6 col-md-3">
              <div className="p-2 px-3 rounded-3 text-center" style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--bs-border-color)' }}>
                <div className="tabular-nums" style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                  index [{idx}]
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>"{city}"</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="row g-2">
          {dictItems.map(([k, v]) => (
            <div key={k} className="col-md-4">
              <div className="p-2 px-3 rounded-3 d-flex align-items-center justify-content-between" style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--bs-border-color)' }}>
                <code style={{ color: 'var(--color-primary)', fontWeight: 700 }}>"{k}"</code>
                <span style={{ color: 'var(--text-subtle)' }}>&rarr;</span>
                <strong style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>{v}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function OopDiagram({ isEn }) {
  const [scoreA, setScoreA] = useState(78)

  return (
    <div>
      <div className="row g-3 align-items-center">
        <div className="col-md-4">
          <div className="p-3 rounded-3" style={{ backgroundColor: '#004CF6', color: '#FFFFFF' }}>
            <div style={{ fontSize: '0.73rem', fontWeight: 700, opacity: 0.9 }}>BLUEPRINT (CLASS)</div>
            <div style={{ fontWeight: 800, fontSize: '1rem' }}>class Student</div>
            <div style={{ fontSize: '0.82rem', opacity: 0.92 }} className="mt-1">
              • name<br />• score<br />• addPoints()
            </div>
          </div>
        </div>

        <div className="col-md-8">
          <div className="row g-2">
            <div className="col-sm-6">
              <div className="p-3 rounded-3" style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--border-accent)' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-accent)' }}>OBJECT 1</div>
                <div style={{ fontWeight: 800 }}>studentA = "Tadala"</div>
                <div className="tabular-nums mb-2" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  score: <strong>{scoreA}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setScoreA((s) => s + 5)}
                  className="btn btn-sm btn-brand-outline"
                  style={{ minHeight: '28px', fontSize: '0.76rem' }}
                >
                  {isEn ? 'studentA.addPoints(5)' : 'Onjezani +5 kwa Tadala'}
                </button>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="p-3 rounded-3" style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--bs-border-color)' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-primary)' }}>OBJECT 2</div>
                <div style={{ fontWeight: 800 }}>studentB = "Chisomo"</div>
                <div className="tabular-nums mb-2" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  score: <strong>84</strong>
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-subtle)' }}>
                  {isEn ? 'Keeps its own data safely!' : 'Deta yake sisintha!'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DatabaseSqlDiagram({ isEn }) {
  const [filterMode, setFilterMode] = useState('all')
  const rows = [
    { id: 1, name: 'Tadala', city: 'Lilongwe', score: 88 },
    { id: 2, name: 'Chisomo', city: 'Mzuzu', score: 62 },
    { id: 3, name: 'Kondwani', city: 'Mzuzu', score: 94 },
    { id: 4, name: 'Mphatso', city: 'Blantyre', score: 71 }
  ]

  const visible = rows.filter((r) => {
    if (filterMode === 'high') return r.score >= 80
    if (filterMode === 'mzuzu') return r.city === 'Mzuzu'
    return true
  })

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <button
          type="button"
          onClick={() => setFilterMode('all')}
          className={`btn btn-sm ${filterMode === 'all' ? 'btn-primary' : 'btn-brand-outline'}`}
          style={{ minHeight: '30px', fontSize: '0.78rem' }}
        >
          SELECT * FROM students;
        </button>
        <button
          type="button"
          onClick={() => setFilterMode('high')}
          className={`btn btn-sm ${filterMode === 'high' ? 'btn-primary' : 'btn-brand-outline'}`}
          style={{ minHeight: '30px', fontSize: '0.78rem' }}
        >
          WHERE score &gt;= 80
        </button>
        <button
          type="button"
          onClick={() => setFilterMode('mzuzu')}
          className={`btn btn-sm ${filterMode === 'mzuzu' ? 'btn-primary' : 'btn-brand-outline'}`}
          style={{ minHeight: '30px', fontSize: '0.78rem' }}
        >
          WHERE city = 'Mzuzu'
        </button>
      </div>

      <div className="table-responsive rounded-3" style={{ backgroundColor: 'var(--bs-secondary-bg)', border: '1px solid var(--bs-border-color)' }}>
        <table className="table table-sm mb-0" style={{ fontSize: '0.86rem' }}>
          <thead>
            <tr>
              <th>id</th>
              <th>name</th>
              <th>city</th>
              <th>score</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.id}>
                <td className="tabular-nums">{r.id}</td>
                <td style={{ fontWeight: 700 }}>{r.name}</td>
                <td>{r.city}</td>
                <td className="tabular-nums" style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{r.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2" style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
        {isEn ? `Showing ${visible.length} of ${rows.length} rows matching your SQL rule.` : `Kuwonetsa mizere ${visible.length} pa ${rows.length} yomwe ikugwirizana ndi funso lanu.`}
      </div>
    </div>
  )
}

function WebBoxDiagram({ isEn }) {
  const [layer, setLayer] = useState('padding')
  const info = {
    margin: isEn ? 'Margin: Space OUTSIDE the box separating this card from neighbors.' : 'Margin: Mpata WAKUNJA kwa bokosi wopatula card iyi ku zina.',
    border: isEn ? 'Border: Visible frame around the box (e.g., 1px solid).' : 'Border: Mphepete kapena mzere wozungulira bokosilo.',
    padding: isEn ? 'Padding: Breathing room INSIDE the box between border and text.' : 'Padding: Mpata WAMKATI pakati pa mzere ndi mawu kuti asakanikirane.',
    content: isEn ? 'Content: The actual heading, photo, or button inside the card.' : 'Content: Mawu, chithunzi, kapena batani lomwe lili pakati.'
  }

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-3">
        {['margin', 'border', 'padding', 'content'].map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLayer(l)}
            className={`btn btn-sm ${layer === l ? 'btn-primary' : 'btn-brand-outline'}`}
            style={{ minHeight: '28px', fontSize: '0.76rem', textTransform: 'capitalize' }}
          >
            {l}
          </button>
        ))}
      </div>

      <div
        className="p-3 rounded-3"
        style={{
          backgroundColor: layer === 'margin' ? 'rgba(255, 90, 54, 0.16)' : 'var(--bs-secondary-bg)',
          border: '1px dashed var(--border-strong)'
        }}
      >
        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-subtle)' }} className="mb-1">
          MARGIN (OUTSIDE)
        </div>
        <div
          className="p-3 rounded-3"
          style={{
            backgroundColor: layer === 'padding' ? 'rgba(0, 76, 246, 0.12)' : 'var(--bg-canvas)',
            border: layer === 'border' ? '3px solid #FF5A36' : '2px solid var(--color-primary)'
          }}
        >
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-primary)' }} className="mb-1">
            BORDER + PADDING (INSIDE)
          </div>
          <div
            className="p-2 px-3 rounded-2 text-center"
            style={{
              backgroundColor: layer === 'content' ? '#004CF6' : 'var(--bg-surface-soft)',
              color: layer === 'content' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 700,
              fontSize: '0.9rem'
            }}
          >
            {isEn ? 'Web Card Content (Heading & Button)' : 'Zolemba za M’bokosi (Content)'}
          </div>
        </div>
      </div>

      <div className="mt-2" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
        <strong style={{ color: 'var(--text-main)' }}>Active Layer:</strong> {info[layer]}
      </div>
    </div>
  )
}

function StepPipelineDiagram({ data, isEn }) {
  const [activeStage, setActiveStage] = useState(1)

  const stages = [
    {
      num: 1,
      title: data.inputLabel || (isEn ? '1. Starting Input' : '1. Zoyambira'),
      detail: data.inputDetail
    },
    {
      num: 2,
      title: data.processLabel || (isEn ? '2. Core Action' : '2. Ntchito Yake'),
      detail: data.processDetail
    },
    {
      num: 3,
      title: data.outputLabel || (isEn ? '3. Result' : '3. Zotsatira'),
      detail: data.outputDetail
    }
  ]

  return (
    <div>
      <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center gap-2">
        {stages.map((st, idx) => {
          const isActive = activeStage === st.num
          return (
            <React.Fragment key={st.num}>
              <button
                type="button"
                onClick={() => setActiveStage(st.num)}
                className="p-3 rounded-3 flex-fill text-start"
                style={{
                  backgroundColor: isActive && st.num === 2 ? '#004CF6' : 'var(--bs-secondary-bg)',
                  color: isActive && st.num === 2 ? '#FFFFFF' : 'var(--text-main)',
                  border: isActive ? '2px solid var(--color-primary)' : '1px solid var(--bs-border-color)',
                  cursor: 'pointer'
                }}
              >
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    color: isActive && st.num === 2 ? '#FFFFFF' : st.num === 3 ? 'var(--color-accent)' : 'var(--color-primary)'
                  }}
                >
                  {st.title}
                </div>
                <div
                  className="mt-1"
                  style={{
                    fontSize: '0.84rem',
                    color: isActive && st.num === 2 ? 'rgba(255,255,255,0.92)' : 'var(--text-muted)',
                    wordBreak: 'break-word'
                  }}
                >
                  {st.detail}
                </div>
              </button>
              {idx < stages.length - 1 && <FlowArrow active={activeStage >= st.num} />}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}

function ConceptDiagram({ guide, language = 'ny' }) {
  if (!guide || !guide.diagramType) return null
  const isEn = language === 'en'
  const badge = isEn ? 'INTERACTIVE VISUAL FIGURE' : 'CHITHUNZI & NDONDOMEKO YOWONEKA'
  const subtitle = isEn ? 'Click or toggle values below to see how it works' : 'Dinani kapena sinthani zomwe zili pansipa kuti muwone momwe zikugwirira ntchito'

  return (
    <DiagramShell title={guide.diagramTitle} subtitle={subtitle} badge={badge}>
      {guide.diagramType === 'what-is-intro' && <WhatIsIntroDiagram data={guide.diagramData || {}} isEn={isEn} />}
      {guide.diagramType === 'variables' && <VariablesBoxDiagram isEn={isEn} />}
      {guide.diagramType === 'strings' && <StringSliceDiagram word={guide.diagramData?.word || 'LILONGWE'} isEn={isEn} />}
      {guide.diagramType === 'control-flow' && <ControlFlowDiagram isEn={isEn} />}
      {guide.diagramType === 'loops' && <LoopStepperDiagram isEn={isEn} />}
      {guide.diagramType === 'functions' && <FunctionMachineDiagram isEn={isEn} />}
      {guide.diagramType === 'collections' && <CollectionsDiagram isEn={isEn} />}
      {guide.diagramType === 'oop' && <OopDiagram isEn={isEn} />}
      {guide.diagramType === 'database-sql' && <DatabaseSqlDiagram isEn={isEn} />}
      {guide.diagramType === 'web-dom-box' && <WebBoxDiagram isEn={isEn} />}
      {guide.diagramType === 'step-pipeline' && <StepPipelineDiagram data={guide.diagramData || {}} isEn={isEn} />}
    </DiagramShell>
  )
}

export default ConceptDiagram
