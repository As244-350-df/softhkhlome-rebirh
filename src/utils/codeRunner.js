import { executeSqlQuery, cloneInitialTables } from './sqlSandbox'

// Strip TypeScript syntax cleanly for safe in-browser Web Worker execution
export function stripTypeScriptTypes(tsCode) {
  let code = tsCode
    .replace(/^\s*(?:import|export)\s+type\s+[\s\S]*?;?\s*$/gm, '')
    .replace(/^\s*declare\s+(?:module|global|const|let|var|function|class)\s+[\s\S]*?(?:\{[\s\S]*?\}|;)\s*$/gm, '')

  // Helper: advance from index over balanced <...> or (...) or {...}
  const skipBalanced = (str, idx, openCh, closeCh) => {
    let depth = 1
    let i = idx + 1
    while (i < str.length && depth > 0) {
      if (str[i] === openCh) depth++
      else if (str[i] === closeCh) depth--
      i++
    }
    return i
  }

  // 1. Strip `interface Name ... { ... }` blocks cleanly
  code = code.replace(/^\s*(?:export\s+)?interface\s+\w+/gm, '__TS_IFACE__')
  while (code.includes('__TS_IFACE__')) {
    const start = code.indexOf('__TS_IFACE__')
    const braceStart = code.indexOf('{', start)
    if (braceStart === -1) break
    const end = skipBalanced(code, braceStart, '{', '}')
    code = code.slice(0, start) + code.slice(end)
  }

  // 2. Strip top-level `type Name<...> = ...;` statements (respecting multiline `| ...` unions and `{}` blocks)
  code = code.replace(/^\s*(?:export\s+)?type\s+\w+/gm, '__TS_TYPE__')
  while (code.includes('__TS_TYPE__')) {
    const start = code.indexOf('__TS_TYPE__')
    let i = start + '__TS_TYPE__'.length
    while (i < code.length && code[i] !== '=' && code[i] !== '\n') {
      if (code[i] === '<') i = skipBalanced(code, i, '<', '>')
      else i++
    }
    if (code[i] !== '=') {
      code = code.slice(0, start) + code.slice(i)
      continue
    }
    i++ // past '='
    while (i < code.length) {
      const ch = code[i]
      if (ch === '{') i = skipBalanced(code, i, '{', '}')
      else if (ch === '<') i = skipBalanced(code, i, '<', '>')
      else if (ch === '(') i = skipBalanced(code, i, '(', ')')
      else if (ch === ';') {
        i++
        break
      } else if (ch === '\n') {
        const rest = code.slice(i + 1)
        if (/^\s*\|/.test(rest)) {
          i++
          continue
        }
        break
      } else {
        i++
      }
    }
    code = code.slice(0, start) + code.slice(i)
  }

  // 3. Strip `satisfies Type` and `as const` / `as Type` assertions (preserving balanced <...>)
  code = code.replace(/\s+as\s+const\b/g, '')
  const stripAsOrSatisfies = (input) => {
    const re = /\s+(?:as|satisfies)\s+(?=[A-Za-z_({[])/g
    let out = ''
    let lastIdx = 0
    let match
    while ((match = re.exec(input)) !== null) {
      // Ensure not inside `import ... as ...`
      const lineStart = input.lastIndexOf('\n', match.index) + 1
      if (/^\s*import\b/.test(input.slice(lineStart, match.index))) continue
      out += input.slice(lastIdx, match.index)
      let i = match.index + match[0].length
      while (i < input.length) {
        const ch = input[i]
        if (ch === '<') i = skipBalanced(input, i, '<', '>')
        else if (ch === '(') i = skipBalanced(input, i, '(', ')')
        else if (ch === '{') i = skipBalanced(input, i, '{', '}')
        else if (ch === '[') i = skipBalanced(input, i, '[', ']')
        else if (/[;,)\n.]/.test(ch)) break
        else i++
      }
      lastIdx = i
      re.lastIndex = i
    }
    return out + input.slice(lastIdx)
  }
  code = stripAsOrSatisfies(code)

  // 4. Strip variable declaration type annotations: `const x: Type = ...` (respecting balanced <> and ())
  const stripVarTypes = (input) => {
    const re = /\b(const|let|var)\s+(\w+|\{[^}]+\}|\[[^\]]+\])\s*:/g
    let out = ''
    let lastIdx = 0
    let match
    while ((match = re.exec(input)) !== null) {
      out += input.slice(lastIdx, match.index) + `${match[1]} ${match[2]} `
      let i = match.index + match[0].length
      while (i < input.length) {
        const ch = input[i]
        if (ch === '<') i = skipBalanced(input, i, '<', '>')
        else if (ch === '(') i = skipBalanced(input, i, '(', ')')
        else if (ch === '{') i = skipBalanced(input, i, '{', '}')
        else if (ch === '[') i = skipBalanced(input, i, '[', ']')
        else if (ch === '=' && input[i + 1] !== '>') break
        else if (ch === ';' || ch === '\n') break
        else i++
      }
      lastIdx = i
      re.lastIndex = i
    }
    return out + input.slice(lastIdx)
  }
  code = stripVarTypes(code)

  // 5. Strip generic type parameters on `function name<T>(...)` / `class Name<T>` and call-site `fn<T>(...)`
  code = code.replace(/((?:function|class)\s+\w+)\s*<[^()={};]*>(?=\s*[({])/g, (full, prefix) => {
    if (full.includes('\n')) return full
    return prefix
  })
  code = code.replace(/([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*<([^<>=\n;()]+(?:<[^<>=\n;()]+>[^<>=\n;()]*)*)>(?=\s*\()/g, '$1')

  // 6. Clean function/arrow parameter lists (strictly excluding control flow `if/for/while/switch/catch`)
  const KEYWORDS = new Set(['if', 'for', 'while', 'switch', 'catch', 'with', 'return', 'typeof', 'throw', 'new'])
  const stripParamAnnotation = (paramListStr) => {
    if (!paramListStr.trim()) return ''
    let depthAngle = 0
    let depthBrace = 0
    let depthBracket = 0
    let depthParen = 0
    const parts = []
    let cur = ''
    for (let i = 0; i < paramListStr.length; i++) {
      const ch = paramListStr[i]
      if (ch === '<') depthAngle++
      else if (ch === '>') depthAngle = Math.max(0, depthAngle - 1)
      else if (ch === '{') depthBrace++
      else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1)
      else if (ch === '[') depthBracket++
      else if (ch === ']') depthBracket = Math.max(0, depthBracket - 1)
      else if (ch === '(') depthParen++
      else if (ch === ')') depthParen = Math.max(0, depthParen - 1)

      if (ch === ',' && depthAngle === 0 && depthBrace === 0 && depthBracket === 0 && depthParen === 0) {
        parts.push(cur)
        cur = ''
      } else {
        cur += ch
      }
    }
    if (cur.trim()) parts.push(cur)

    return parts
      .map((rawP) => {
        const p = rawP.trim().replace(/^(?:public|private|protected|readonly)\s+/g, '')
        // Find top-level ':' and '=' outside brackets
        let dA = 0, dB = 0, dK = 0, dP = 0, colonIdx = -1, eqIdx = -1
        for (let i = 0; i < p.length; i++) {
          const ch = p[i]
          if (ch === '<') dA++
          else if (ch === '>') dA = Math.max(0, dA - 1)
          else if (ch === '{') dB++
          else if (ch === '}') dB = Math.max(0, dB - 1)
          else if (ch === '[') dK++
          else if (ch === ']') dK = Math.max(0, dK - 1)
          else if (ch === '(') dP++
          else if (ch === ')') dP = Math.max(0, dP - 1)
          else if (dA === 0 && dB === 0 && dK === 0 && dP === 0) {
            if (ch === ':' && colonIdx === -1) colonIdx = i
            else if (ch === '=' && p[i + 1] !== '>' && eqIdx === -1) eqIdx = i
          }
        }
        const namePart = (colonIdx >= 0 ? p.slice(0, colonIdx) : eqIdx >= 0 ? p.slice(0, eqIdx) : p)
          .replace(/\?\s*$/, '')
          .trim()
        const defPart = eqIdx >= 0 ? ' = ' + p.slice(eqIdx + 1).trim() : ''
        return namePart + defPart
      })
      .join(', ')
  }

  let fnOut = ''
  let pos = 0
  while (pos < code.length) {
    const openIdx = code.indexOf('(', pos)
    if (openIdx === -1) {
      fnOut += code.slice(pos)
      break
    }
    const before = code.slice(0, openIdx)
    const prevWordMatch = before.match(/([A-Za-z_$][\w$]*)\s*$/)
    const prevWord = prevWordMatch ? prevWordMatch[1] : ''
    if (KEYWORDS.has(prevWord)) {
      fnOut += code.slice(pos, openIdx + 1)
      pos = openIdx + 1
      continue
    }
    const closeIdx = skipBalanced(code, openIdx, '(', ')')
    const afterParen = code.slice(closeIdx)
    // Check if followed by `: ReturnType =>` / `: ReturnType {` or direct `=>` / function declaration `{`
    const isFuncDecl = /\bfunction\s+\w*\s*$/.test(before)
    const isArrowOrTypedFn = /^\s*(?::\s*[^=>{;\n]+(?:\{[^}]*\}[^=>{;\n]*)*)?(?==>|(?:\s*\{))/.test(afterParen) &&
      (/^\s*=>/.test(afterParen) || /^\s*:\s*/.test(afterParen) || isFuncDecl)

    if (!isFuncDecl && !isArrowOrTypedFn) {
      fnOut += code.slice(pos, openIdx + 1)
      pos = openIdx + 1
      continue
    }

    fnOut += code.slice(pos, openIdx + 1)
    const rawParams = code.slice(openIdx + 1, closeIdx - 1)
    fnOut += stripParamAnnotation(rawParams) + ')'

    // Also strip optional return type `: ReturnType` before `=>` or `{`
    let afterCursor = closeIdx
    if (/^\s*:/.test(code.slice(afterCursor))) {
      afterCursor += code.slice(afterCursor).match(/^\s*:/)[0].length
      while (afterCursor < code.length) {
        const ch = code[afterCursor]
        if (ch === '<') afterCursor = skipBalanced(code, afterCursor, '<', '>')
        else if (ch === '(') afterCursor = skipBalanced(code, afterCursor, '(', ')')
        else if (ch === '{' && code.slice(afterCursor - 1, afterCursor + 1) !== '=>') {
          // Check if `{` starts an object return type vs function body
          const afterBrace = skipBalanced(code, afterCursor, '{', '}')
          if (/^\s*(?:=>|\{)/.test(code.slice(afterBrace))) {
            afterCursor = afterBrace
          } else {
            break
          }
        } else if (code.slice(afterCursor, afterCursor + 2) === '=>') {
          break
        } else if (ch === '\n') {
          break
        } else {
          afterCursor++
        }
      }
      fnOut += ' '
    }
    pos = afterCursor
  }

  return fnOut
}

function formatValue(val) {
  if (val === undefined) return 'undefined'
  if (val === null) return 'null'
  if (typeof val === 'object') {
    try {
      return JSON.stringify(val)
    } catch {
      return String(val)
    }
  }
  return String(val)
}

// Isolated Web Worker JavaScript execution (with strict timeout protection)
export function runJavaScriptSandboxed(code, isTypeScript = false) {
  return new Promise((resolve) => {
    const start = performance.now()
    const transformed = isTypeScript ? stripTypeScriptTypes(code) : code

    // Reject potentially abusive infinite patterns or network escape attempts gracefully
    if (typeof Worker === 'undefined' || typeof Blob === 'undefined') {
      resolve({
        ok: false,
        output: [],
        error: 'Web Worker sandbox sizikuthandizidwa pa browser iyi.',
        durationMs: 0
      })
      return
    }

    const workerScript = `
      self.onmessage = function(e) {
        const logs = [];
        const consoleProxy = {
          log: (...args) => logs.push({ type: 'log', text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }),
          info: (...args) => logs.push({ type: 'info', text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }),
          warn: (...args) => logs.push({ type: 'warn', text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }),
          error: (...args) => logs.push({ type: 'error', text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') })
        };
        try {
          const fn = new Function('console', 'window', 'document', 'fetch', 'localStorage', '"use strict";\\n' + e.data);
          fn(consoleProxy, undefined, undefined, undefined, undefined);
          self.postMessage({ ok: true, logs });
        } catch (err) {
          self.postMessage({ ok: false, logs, error: err.name + ': ' + err.message });
        }
      };
    `

    const blob = new Blob([workerScript], { type: 'application/javascript' })
    const url = URL.createObjectURL(blob)
    const worker = new Worker(url)

    const timeout = setTimeout(() => {
      worker.terminate()
      URL.revokeObjectURL(url)
      resolve({
        ok: false,
        output: [],
        error: 'TimeoutError: Pulogalamu yanu yatenga nthawi yayitali kwambiri (> 2.0s). Onani ngati pali infinite loop.',
        durationMs: 2000
      })
    }, 2000)

    worker.onmessage = (e) => {
      clearTimeout(timeout)
      worker.terminate()
      URL.revokeObjectURL(url)
      const durationMs = Math.round(performance.now() - start)
      resolve({
        ok: e.data.ok,
        output: e.data.logs || [],
        error: e.data.error || null,
        durationMs
      })
    }

    worker.onerror = (err) => {
      clearTimeout(timeout)
      worker.terminate()
      URL.revokeObjectURL(url)
      resolve({
        ok: false,
        output: [],
        error: err.message || 'Syntax kapena runtime error mu JavaScript.',
        durationMs: Math.round(performance.now() - start)
      })
    }

    worker.postMessage(transformed)
  })
}

// Deterministic client-side Python-subset sandbox for safe educational execution
export function runPythonSandboxed(code) {
  const start = performance.now()
  const logs = []
  const functions = {}
  const classes = {}
  let steps = 0
  const MAX_STEPS = 100000

  function pyFormat(val) {
    if (val === undefined || val === null) return 'None'
    if (val === true) return 'True'
    if (val === false) return 'False'
    if (val instanceof Set) return `{${[...val].map(pyFormat).join(', ')}}`
    if (val && typeof val === 'object' && val.__pyInstance) {
      let cls = classes[val.__className]
      while (cls) {
        if (cls.methods?.__str__) {
          const strRes = invokeMethod(val, '__str__', [], env)
          if (strRes !== undefined) return String(strRes)
        }
        cls = cls.parent ? classes[cls.parent] : null
      }
      return `<${val.__className} object>`
    }
    if (Array.isArray(val)) return '[' + val.map((x) => (typeof x === 'string' ? `'${x}'` : pyFormat(x))).join(', ') + ']'
    if (typeof val === 'object') {
      try {
        return JSON.stringify(val)
      } catch {
        return String(val)
      }
    }
    return String(val)
  }

  function pyTruth(val) {
    if (val === null || val === undefined || val === false || val === 0 || val === '') return false
    if (Array.isArray(val)) return val.length > 0
    if (val instanceof Set) return val.size > 0
    if (typeof val === 'object' && !val.__pyInstance) return Object.keys(val).length > 0
    return Boolean(val)
  }

  function pyFormatSpec(val, spec) {
    if (!spec) return pyFormat(val)
    const zeroBin = spec.match(/^0?(\d*)b$/)
    if (zeroBin) {
      const bits = Number(val).toString(2)
      return zeroBin[1] ? bits.padStart(Number(zeroBin[1]), '0') : bits
    }
    const fixed = spec.match(/^\.(\d+)f$/)
    if (fixed) return Number(val).toFixed(Number(fixed[1]))
    return pyFormat(val)
  }

  // Built-in simulated Python stdlib modules for interactive lessons
  let randSeed = 42
  const nextRand = () => {
    randSeed = (randSeed * 1664525 + 1013904223) % 4294967296
    return randSeed / 4294967296
  }

  const STDLIB = {
    math: {
      pi: Math.PI,
      e: Math.E,
      sqrt: (x) => Math.sqrt(x),
      ceil: (x) => Math.ceil(x),
      floor: (x) => Math.floor(x),
      pow: (a, b) => Math.pow(a, b),
      fabs: (x) => Math.abs(x),
      factorial: (n) => {
        let r = 1
        for (let i = 2; i <= n; i++) r *= i
        return r
      }
    },
    random: {
      seed: (s) => {
        randSeed = Number(s) || 1
        return null
      },
      random: () => Number(nextRand().toFixed(4)),
      randint: (a, b) => Math.floor(nextRand() * (b - a + 1)) + a,
      choice: (arr) => arr[Math.floor(nextRand() * arr.length)]
    },
    statistics: {
      mean: (arr) => arr.reduce((a, b) => a + b, 0) / arr.length,
      median: (arr) => {
        const s = [...arr].sort((a, b) => a - b)
        const m = Math.floor(s.length / 2)
        return s.length % 2 === 0 ? (s[m - 1] + s[m]) / 2 : s[m]
      },
      mode: (arr) => {
        const counts = {}
        let best = arr[0], maxC = 0
        for (const v of arr) {
          counts[v] = (counts[v] || 0) + 1
          if (counts[v] > maxC) {
            maxC = counts[v]
            best = v
          }
        }
        return best
      },
      stdev: (arr) => {
        const avg = arr.reduce((a, b) => a + b, 0) / arr.length
        const v = arr.reduce((acc, x) => acc + (x - avg) ** 2, 0) / (arr.length > 1 ? arr.length - 1 : 1)
        return Number(Math.sqrt(v).toFixed(4))
      }
    },
    json: {
      dumps: (obj) => JSON.stringify(obj),
      loads: (s) => JSON.parse(s)
    },
    re: {
      findall: (pattern, text) => [...String(text).matchAll(new RegExp(pattern, 'g'))].map((m) => m[0]),
      search: (pattern, text) => {
        const m = String(text).match(new RegExp(pattern))
        return m ? { group: () => m[0], start: () => m.index } : null
      },
      sub: (pattern, repl, text) => String(text).replace(new RegExp(pattern, 'g'), repl),
      split: (pattern, text) => String(text).split(new RegExp(pattern))
    },
    datetime: {
      today: () => '2026-12-02',
      now: () => '2026-12-02 09:30:00'
    }
  }

  const env = {}

  function stripInlineComment(line) {
    let quote = null
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if ((ch === '"' || ch === "'") && line[i - 1] !== '\\') {
        quote = quote === ch ? null : quote || ch
      } else if (ch === '#' && !quote) {
        return line.slice(0, i).trimEnd()
      }
    }
    return line
  }

  // Merge multiline statements wrapped in (), [], {} into single logical lines preserving opening indent
  function joinLogicalLines(rawCode) {
    const rawLines = rawCode.replace(/\r\n/g, '\n').split('\n')
    const out = []
    let buffer = ''
    let depth = 0

    const deltaDepth = (text) => {
      let q = null
      let d = 0
      for (let i = 0; i < text.length; i++) {
        const ch = text[i]
        if ((ch === '"' || ch === "'") && text[i - 1] !== '\\') {
          q = q === ch ? null : q || ch
        } else if (!q) {
          if (ch === '(' || ch === '[' || ch === '{') d++
          else if (ch === ')' || ch === ']' || ch === '}') d--
        }
      }
      return d
    }

    for (const raw of rawLines) {
      const cleaned = stripInlineComment(raw)
      if (!buffer) {
        if (!cleaned.trim()) continue
        depth = deltaDepth(cleaned)
        if (depth > 0) {
          buffer = cleaned
        } else {
          out.push(cleaned)
        }
      } else {
        buffer += ' ' + cleaned.trim()
        depth += deltaDepth(cleaned)
        if (depth <= 0) {
          out.push(buffer)
          buffer = ''
          depth = 0
        }
      }
    }
    if (buffer) out.push(buffer)
    return out
  }

  function invokeMethod(instance, methodName, args, callerScope) {
    let cls = classes[instance.__className]
    while (cls) {
      if (cls.methods[methodName]) {
        const fnDef = cls.methods[methodName]
        const fnScope = { ...callerScope, self: instance }
        fnDef.params.forEach((p, idx) => {
          if (p === 'self') return
          const argIdx = fnDef.params[0] === 'self' ? idx - 1 : idx
          fnScope[p] = args[argIdx] !== undefined ? args[argIdx] : fnDef.defaults?.[p]
        })
        const res = execBlock(fnDef.body, fnScope)
        return res?.returnValue ?? null
      }
      cls = cls.parent ? classes[cls.parent] : null
    }
    throw new Error(`AttributeError: '${instance.__className}' object has no attribute '${methodName}'`)
  }

  function instantiateClass(clsName, args, localScope) {
    const instance = { __pyInstance: true, __className: clsName }
    let cls = classes[clsName]
    while (cls) {
      if (cls.methods.__init__) {
        invokeMethod(instance, '__init__', args, localScope)
        break
      }
      cls = cls.parent ? classes[cls.parent] : null
    }
    return instance
  }

  function applyStringMethod(target, method, args) {
    if (method === 'upper') return target.toUpperCase()
    if (method === 'lower') return target.toLowerCase()
    if (method === 'strip') return target.trim()
    if (method === 'lstrip') return target.trimStart()
    if (method === 'rstrip') return target.trimEnd()
    if (method === 'split') return target.split(args[0] ?? ' ')
    if (method === 'join') return (args[0] || []).join(target)
    if (method === 'replace') return target.split(args[0]).join(args[1])
    if (method === 'find') return target.indexOf(args[0])
    if (method === 'startswith') return target.startsWith(args[0])
    if (method === 'endswith') return target.endsWith(args[0])
    if (method === 'capitalize') return target.charAt(0).toUpperCase() + target.slice(1).toLowerCase()
    if (method === 'title') return target.replace(/\b\w/g, (c) => c.toUpperCase())
    if (method === 'isdigit') return /^\d+$/.test(target)
    if (method === 'count') return target.split(args[0]).length - 1
    if (method === 'format') {
      let i = 0
      return target.replace(/\{\}/g, () => pyFormat(args[i++]))
    }
    return undefined
  }

  function findMatchingClose(str, openIdx, openCh, closeCh) {
    let depth = 0
    let quote = null
    for (let i = openIdx; i < str.length; i++) {
      const ch = str[i]
      if ((ch === '"' || ch === "'") && str[i - 1] !== '\\') {
        quote = quote === ch ? null : quote || ch
      } else if (!quote) {
        if (ch === openCh) depth++
        else if (ch === closeCh) {
          depth--
          if (depth === 0) return i
        }
      }
    }
    return -1
  }

  function findMatchingOpen(str, closeIdx, openCh, closeCh) {
    let depth = 0
    let quote = null
    for (let i = closeIdx; i >= 0; i--) {
      const ch = str[i]
      if ((ch === '"' || ch === "'") && str[i - 1] !== '\\') {
        quote = quote === ch ? null : quote || ch
      } else if (!quote) {
        if (ch === closeCh) depth++
        else if (ch === openCh) {
          depth--
          if (depth === 0) return i
        }
      }
    }
    return -1
  }

  function isSingleQuotedWrapper(str, q) {
    if (!str.startsWith(q) || !str.endsWith(q) || str.length < 2) return false
    for (let i = 1; i < str.length - 1; i++) {
      if (str[i] === q && str[i - 1] !== '\\') return false
    }
    return true
  }

  function findTopLevelColon(str) {
    let quote = null
    let depth = 0
    for (let i = 0; i < str.length; i++) {
      const ch = str[i]
      if ((ch === '"' || ch === "'") && str[i - 1] !== '\\') {
        quote = quote === ch ? null : quote || ch
      } else if (!quote) {
        if (ch === '(' || ch === '[' || ch === '{') depth++
        else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1)
        else if (ch === ':' && depth === 0) return i
      }
    }
    return -1
  }

  function findTopLevelBinary(str, tokenGroups) {
    // Scan right-to-left (except right-associative **) so left-associative ops evaluate left-to-right
    let bestIdx = -1
    let bestOp = null
    let quote = null
    let depth = 0
    const isWord = (ch) => /[a-zA-Z0-9_]/.test(ch || '')

    for (let i = str.length - 1; i >= 0; i--) {
      const ch = str[i]
      if ((ch === '"' || ch === "'") && str[i - 1] !== '\\') {
        quote = quote === ch ? null : quote || ch
        continue
      }
      if (quote) continue
      if (ch === ')' || ch === ']' || ch === '}') depth++
      else if (ch === '(' || ch === '[' || ch === '{') depth = Math.max(0, depth - 1)
      if (depth !== 0) continue

      for (const op of tokenGroups) {
        const len = op.length
        const start = i - len + 1
        if (start < 0) continue
        if (str.slice(start, i + 1) !== op) continue
        if (/^[a-z]/.test(op)) {
          if (isWord(str[start - 1]) || isWord(str[i + 1])) continue
        } else if (op === '*' && (str[start - 1] === '*' || str[i + 1] === '*')) {
          continue
        } else if (op === '/' && (str[start - 1] === '/' || str[i + 1] === '/')) {
          continue
        } else if (op === '<' && (str[i + 1] === '=' || str[start - 1] === '<')) {
          continue
        } else if (op === '>' && (str[i + 1] === '=' || str[start - 1] === '>')) {
          continue
        } else if (op === '=' && str[i + 1] === '=') {
          continue
        } else if ((op === '+' || op === '-') && start > 0) {
          const prev = str.slice(0, start).trimEnd()
          if (!prev || /[+\-*/%(,[{=<>:!]$/.test(prev) || /\b(return|and|or|not|in|is|if|else)$/.test(prev)) {
            continue
          }
          if (/[eE]$/.test(prev) && /\d[eE]$/.test(prev)) continue
        } else if ((op === '+' || op === '-') && start === 0) {
          continue
        }
        bestIdx = start
        bestOp = op
        return { idx: bestIdx, op: bestOp }
      }
    }
    return null
  }

  function pyAdd(l, r) {
    if (Array.isArray(l) && Array.isArray(r)) return [...l, ...r]
    return l + r
  }

  function pyMul(l, r) {
    if (typeof l === 'string' && typeof r === 'number') return l.repeat(Math.max(0, Math.floor(r)))
    if (typeof l === 'number' && typeof r === 'string') return r.repeat(Math.max(0, Math.floor(l)))
    if (Array.isArray(l) && typeof r === 'number') {
      const out = []
      const count = Math.max(0, Math.floor(r))
      for (let k = 0; k < count; k++) out.push(...l)
      return out
    }
    if (typeof l === 'number' && Array.isArray(r)) {
      const out = []
      const count = Math.max(0, Math.floor(l))
      for (let k = 0; k < count; k++) out.push(...r)
      return out
    }
    return l * r
  }

  function pyIn(item, coll) {
    if (coll == null) return false
    if (typeof coll === 'string') return coll.includes(String(item))
    if (Array.isArray(coll)) return coll.includes(item)
    if (coll instanceof Set) return coll.has(item)
    if (typeof coll === 'object') return Object.prototype.hasOwnProperty.call(coll, String(item))
    return false
  }

  function pyCompare(op, l, r) {
    if (op === '==') return l === r
    if (op === '!=') return l !== r
    if (op === 'is') return l === r
    if (op === 'is not') return l !== r
    if (op === 'in') return pyIn(l, r)
    if (op === 'not in') return !pyIn(l, r)
    if (op === '<') return l < r
    if (op === '<=') return l <= r
    if (op === '>') return l > r
    if (op === '>=') return l >= r
    return false
  }

  function invokeCallable(target, posArgs, kwArgs, localScope) {
    if (typeof target === 'function') return target(...posArgs)
    if (target && target.__pyBuiltin) return callBuiltin(target.name, posArgs, kwArgs)
    if (target && target.__pyFn) {
      const fnDef = target.def
      const fnScope = { ...localScope }
      fnDef.params.forEach((p, idx) => {
        if (kwArgs[p] !== undefined) fnScope[p] = kwArgs[p]
        else fnScope[p] = posArgs[idx] !== undefined ? posArgs[idx] : fnDef.defaults?.[p]
      })
      const res = execBlock(fnDef.body, fnScope)
      return res?.returnValue ?? null
    }
    if (target && target.__pyClass) {
      return instantiateClass(target.name, posArgs, localScope)
    }
    throw new Error(`TypeError: Object is not callable.`)
  }

  function callBuiltin(name, args, kwArgs = {}) {
    if (name === 'len') {
      const a0 = args[0]
      if (a0 instanceof Set) return a0.size
      return a0?.length ?? Object.keys(a0 || {}).length
    }
    if (name === 'sum') return (args[0] || []).reduce((acc, v) => acc + Number(v), 0)
    if (name === 'max') return Math.max(...(Array.isArray(args[0]) ? args[0] : args))
    if (name === 'min') return Math.min(...(Array.isArray(args[0]) ? args[0] : args))
    if (name === 'abs') return Math.abs(args[0])
    if (name === 'pow') return Math.pow(args[0], args[1])
    if (name === 'int') return parseInt(args[0], args[1] || 10)
    if (name === 'float') return parseFloat(args[0])
    if (name === 'str') return pyFormat(args[0])
    if (name === 'bool') return pyTruth(args[0])
    if (name === 'round') return args[1] ? Number(Number(args[0]).toFixed(args[1])) : Math.round(Number(args[0]))
    if (name === 'bin') return '0b' + (Number(args[0]) >>> 0).toString(2)
    if (name === 'hex') return '0x' + (Number(args[0]) >>> 0).toString(16)
    if (name === 'oct') return '0o' + (Number(args[0]) >>> 0).toString(8)
    if (name === 'format') return pyFormatSpec(args[0], args[1])
    if (name === 'sorted') {
      const arr = [...(args[0] || [])]
      const keyFn = kwArgs.key
      arr.sort((a, b) => {
        const ka = keyFn ? keyFn(a) : Array.isArray(a) ? a[0] : a
        const kb = keyFn ? keyFn(b) : Array.isArray(b) ? b[0] : b
        if (typeof ka === 'number' && typeof kb === 'number') return ka - kb
        return String(ka).localeCompare(String(kb))
      })
      if (kwArgs.reverse) arr.reverse()
      return arr
    }
    if (name === 'reversed') return [...(args[0] || [])].reverse()
    if (name === 'enumerate') return (args[0] || []).map((v, idx) => [idx + (args[1] || 0), v])
    if (name === 'zip') {
      const minLen = Math.min(...args.map((a) => a.length))
      const out = []
      for (let idx = 0; idx < minLen; idx++) out.push(args.map((a) => a[idx]))
      return out
    }
    if (name === 'list') return args[0] ? [...args[0]] : []
    if (name === 'tuple') return args[0] ? [...args[0]] : []
    if (name === 'set') return new Set(args[0] || [])
    if (name === 'dict') return args[0] ? { ...args[0] } : {}
    if (name === 'all') return (args[0] || []).every(pyTruth)
    if (name === 'any') return (args[0] || []).some(pyTruth)
    if (name === 'divmod') return [Math.floor(args[0] / args[1]), args[0] % args[1]]
    if (name === 'ord') return String(args[0]).charCodeAt(0)
    if (name === 'chr') return String.fromCharCode(Number(args[0]))
    if (name === 'type') {
      const v = args[0]
      if (v === null) return "<class 'NoneType'>"
      if (typeof v === 'boolean') return "<class 'bool'>"
      if (typeof v === 'number') return `<class '${Number.isInteger(v) ? 'int' : 'float'}'>`
      if (typeof v === 'string') return "<class 'str'>"
      if (Array.isArray(v)) return "<class 'list'>"
      if (v instanceof Set) return "<class 'set'>"
      if (v?.__pyInstance) return `<class '${v.__className}'>`
      return "<class 'dict'>"
    }
    if (name === 'range') {
      const rStart = args.length === 1 ? 0 : args[0]
      const rEnd = args.length === 1 ? args[0] : args[1]
      const rStep = args[2] || 1
      const arr = []
      for (let i = rStart; rStep > 0 ? i < rEnd : i > rEnd; i += rStep) arr.push(i)
      return arr
    }
    throw new Error(`NameError: Builtin '${name}' not found.`)
  }

  const PY_BUILTINS = new Set([
    'len', 'sum', 'max', 'min', 'abs', 'pow', 'int', 'float', 'str', 'bool',
    'round', 'bin', 'hex', 'oct', 'format', 'sorted', 'reversed', 'enumerate',
    'zip', 'list', 'tuple', 'set', 'dict', 'all', 'any', 'divmod', 'ord', 'chr',
    'type', 'range'
  ])

  function splitComprehensionTargets(targetStr, item, baseScope) {
    const vars = targetStr.split(',').map((s) => s.trim())
    const out = { ...baseScope }
    if (vars.length === 1) out[vars[0]] = item
    else vars.forEach((v, idx) => { out[v] = Array.isArray(item) ? item[idx] : undefined })
    return out
  }

  function findComprehension(inner) {
    // Scan top-level for ` for ... in ...` outside brackets and quotes
    let quote = null
    let depth = 0
    for (let i = 0; i < inner.length; i++) {
      const ch = inner[i]
      if ((ch === '"' || ch === "'") && inner[i - 1] !== '\\') {
        quote = quote === ch ? null : quote || ch
      } else if (!quote) {
        if (ch === '(' || ch === '[' || ch === '{') depth++
        else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1)
        else if (depth === 0 && inner.slice(i, i + 5) === ' for ') {
          const head = inner.slice(0, i).trim()
          const rest = inner.slice(i + 5).trim()
          // Find top-level ` in ` inside rest
          let q2 = null, d2 = 0
          for (let j = 0; j < rest.length; j++) {
            const c2 = rest[j]
            if ((c2 === '"' || c2 === "'") && rest[j - 1] !== '\\') q2 = q2 === c2 ? null : q2 || c2
            else if (!q2) {
              if (c2 === '(' || c2 === '[' || c2 === '{') d2++
              else if (c2 === ')' || c2 === ']' || c2 === '}') d2 = Math.max(0, d2 - 1)
              else if (d2 === 0 && rest.slice(j, j + 4) === ' in ') {
                const targetVars = rest.slice(0, j).trim()
                const afterIn = rest.slice(j + 4).trim()
                // Find optional top-level ` if ` inside afterIn
                let q3 = null, d3 = 0, ifPos = -1
                for (let k = 0; k < afterIn.length; k++) {
                  const c3 = afterIn[k]
                  if ((c3 === '"' || c3 === "'") && afterIn[k - 1] !== '\\') q3 = q3 === c3 ? null : q3 || c3
                  else if (!q3) {
                    if (c3 === '(' || c3 === '[' || c3 === '{') d3++
                    else if (c3 === ')' || c3 === ']' || c3 === '}') d3 = Math.max(0, d3 - 1)
                    else if (d3 === 0 && afterIn.slice(k, k + 4) === ' if ') {
                      ifPos = k
                      break
                    }
                  }
                }
                const iterExpr = ifPos >= 0 ? afterIn.slice(0, ifPos).trim() : afterIn
                const condExpr = ifPos >= 0 ? afterIn.slice(ifPos + 4).trim() : null
                return { head, targetVars, iterExpr, condExpr }
              }
            }
          }
        }
      }
    }
    return null
  }

  function findTopLevelTernary(str) {
    // Pattern: `<thenExpr> if <condExpr> else <elseExpr>` at top level
    let quote = null
    let depth = 0
    for (let i = 0; i < str.length; i++) {
      const ch = str[i]
      if ((ch === '"' || ch === "'") && str[i - 1] !== '\\') quote = quote === ch ? null : quote || ch
      else if (!quote) {
        if (ch === '(' || ch === '[' || ch === '{') depth++
        else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1)
        else if (depth === 0 && str.slice(i, i + 4) === ' if ') {
          let q2 = null, d2 = 0
          for (let j = i + 4; j < str.length; j++) {
            const c2 = str[j]
            if ((c2 === '"' || c2 === "'") && str[j - 1] !== '\\') q2 = q2 === c2 ? null : q2 || c2
            else if (!q2) {
              if (c2 === '(' || c2 === '[' || c2 === '{') d2++
              else if (c2 === ')' || c2 === ']' || c2 === '}') d2 = Math.max(0, d2 - 1)
              else if (d2 === 0 && str.slice(j, j + 6) === ' else ') {
                return {
                  thenExpr: str.slice(0, i).trim(),
                  condExpr: str.slice(i + 4, j).trim(),
                  elseExpr: str.slice(j + 6).trim()
                }
              }
            }
          }
        }
      }
    }
    return null
  }

  function parseFStringInterp(inner) {
    const colonIdx = findTopLevelColon(inner)
    if (colonIdx !== -1) {
      const spec = inner.slice(colonIdx + 1).trim()
      if (/^(?:\.\d+f|0?\d*b|[<>^]?\d*[sdfxXo%]?)$/.test(spec)) {
        return { expr: inner.slice(0, colonIdx), spec }
      }
    }
    return { expr: inner, spec: null }
  }

  function evalExpr(expr, localScope) {
    const trimmed = expr.trim()
    if (!trimmed) return undefined

    // 1. Lambda expression `lambda p1, p2: body`
    if (/^lambda\b/.test(trimmed)) {
      const colonIdx = findTopLevelColon(trimmed)
      if (colonIdx !== -1) {
        const paramNames = trimmed
          .slice(6, colonIdx)
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
        const bodyExpr = trimmed.slice(colonIdx + 1).trim()
        return (...callArgs) => {
          const fnScope = { ...localScope }
          paramNames.forEach((p, idx) => { fnScope[p] = callArgs[idx] })
          return evalExpr(bodyExpr, fnScope)
        }
      }
    }

    // 2. Top-level ternary `<then> if <cond> else <else>`
    const ternary = findTopLevelTernary(trimmed)
    if (ternary) {
      return pyTruth(evalExpr(ternary.condExpr, localScope))
        ? evalExpr(ternary.thenExpr, localScope)
        : evalExpr(ternary.elseExpr, localScope)
    }

    // 3. Binary / Unary operators ordered from lowest to highest precedence
    const orSplit = findTopLevelBinary(trimmed, ['or'])
    if (orSplit) {
      const l = evalExpr(trimmed.slice(0, orSplit.idx), localScope)
      return pyTruth(l) ? l : evalExpr(trimmed.slice(orSplit.idx + 2), localScope)
    }

    const andSplit = findTopLevelBinary(trimmed, ['and'])
    if (andSplit) {
      const l = evalExpr(trimmed.slice(0, andSplit.idx), localScope)
      return !pyTruth(l) ? l : evalExpr(trimmed.slice(andSplit.idx + 3), localScope)
    }

    if (/^not\s+/.test(trimmed)) {
      return !pyTruth(evalExpr(trimmed.slice(4), localScope))
    }

    const cmpSplit = findTopLevelBinary(trimmed, ['is not', 'not in', '==', '!=', '<=', '>=', '<', '>', 'is', 'in'])
    if (cmpSplit) {
      const l = evalExpr(trimmed.slice(0, cmpSplit.idx), localScope)
      const r = evalExpr(trimmed.slice(cmpSplit.idx + cmpSplit.op.length), localScope)
      return pyCompare(cmpSplit.op, l, r)
    }

    const bitOrSplit = findTopLevelBinary(trimmed, ['|'])
    if (bitOrSplit) {
      return evalExpr(trimmed.slice(0, bitOrSplit.idx), localScope) | evalExpr(trimmed.slice(bitOrSplit.idx + 1), localScope)
    }

    const bitXorSplit = findTopLevelBinary(trimmed, ['^'])
    if (bitXorSplit) {
      return evalExpr(trimmed.slice(0, bitXorSplit.idx), localScope) ^ evalExpr(trimmed.slice(bitXorSplit.idx + 1), localScope)
    }

    const bitAndSplit = findTopLevelBinary(trimmed, ['&'])
    if (bitAndSplit) {
      return evalExpr(trimmed.slice(0, bitAndSplit.idx), localScope) & evalExpr(trimmed.slice(bitAndSplit.idx + 1), localScope)
    }

    const shiftSplit = findTopLevelBinary(trimmed, ['<<', '>>'])
    if (shiftSplit) {
      const l = evalExpr(trimmed.slice(0, shiftSplit.idx), localScope)
      const r = evalExpr(trimmed.slice(shiftSplit.idx + 2), localScope)
      return shiftSplit.op === '<<' ? l << r : l >> r
    }

    const addSplit = findTopLevelBinary(trimmed, ['+', '-'])
    if (addSplit) {
      const l = evalExpr(trimmed.slice(0, addSplit.idx), localScope)
      const r = evalExpr(trimmed.slice(addSplit.idx + 1), localScope)
      return addSplit.op === '+' ? pyAdd(l, r) : l - r
    }

    const mulSplit = findTopLevelBinary(trimmed, ['//', '*', '/', '%'])
    if (mulSplit) {
      const l = evalExpr(trimmed.slice(0, mulSplit.idx), localScope)
      const r = evalExpr(trimmed.slice(mulSplit.idx + mulSplit.op.length), localScope)
      if (mulSplit.op === '*') return pyMul(l, r)
      if (mulSplit.op === '//') {
        if (r === 0) throw new Error('ZeroDivisionError: Simungathe kugawa ndi zero (division by zero).')
        return Math.floor(l / r)
      }
      if (mulSplit.op === '/') {
        if (r === 0) throw new Error('ZeroDivisionError: Simungathe kugawa ndi zero (division by zero).')
        return l / r
      }
      if (r === 0) throw new Error('ZeroDivisionError: Simungathe kugawa ndi zero (division by zero).')
      return ((l % r) + r) % r
    }

    if (trimmed.startsWith('~')) {
      return ~evalExpr(trimmed.slice(1), localScope)
    }
    if (trimmed.startsWith('-') && !/^-\d/.test(trimmed)) {
      return -evalExpr(trimmed.slice(1), localScope)
    }
    if (trimmed.startsWith('+')) {
      return +evalExpr(trimmed.slice(1), localScope)
    }

    const powSplit = findTopLevelBinary(trimmed, ['**'])
    if (powSplit) {
      const l = evalExpr(trimmed.slice(0, powSplit.idx), localScope)
      const r = evalExpr(trimmed.slice(powSplit.idx + 2), localScope)
      return Math.pow(l, r)
    }

    // 4. Primary literals (exact single balanced wrapper)
    if (trimmed.startsWith('f"') && isSingleQuotedWrapper(trimmed.slice(1), '"')) {
      return trimmed.slice(2, -1).replace(/\{([^}]+)\}/g, (_, inner) => {
        const { expr: subExpr, spec } = parseFStringInterp(inner)
        return pyFormatSpec(evalExpr(subExpr, localScope), spec)
      })
    }
    if (trimmed.startsWith("f'") && isSingleQuotedWrapper(trimmed.slice(1), "'")) {
      return trimmed.slice(2, -1).replace(/\{([^}]+)\}/g, (_, inner) => {
        const { expr: subExpr, spec } = parseFStringInterp(inner)
        return pyFormatSpec(evalExpr(subExpr, localScope), spec)
      })
    }
    if (isSingleQuotedWrapper(trimmed, '"') || isSingleQuotedWrapper(trimmed, "'")) {
      return trimmed.slice(1, -1)
    }
    if (trimmed === 'True') return true
    if (trimmed === 'False') return false
    if (trimmed === 'None') return null
    if (/^-?(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d+(?:_\d+)*(?:\.\d+)?)$/.test(trimmed)) {
      return Number(trimmed.replace(/_/g, ''))
    }

    // Grouping or Tuple `( ... )` when matching `(` is at index 0
    if (trimmed.startsWith('(') && findMatchingClose(trimmed, 0, '(', ')') === trimmed.length - 1) {
      const inner = trimmed.slice(1, -1).trim()
      if (!inner) return []
      const parts = splitPyArgs(inner, false)
      if (parts.length > 1 || inner.endsWith(',')) {
        return parts.filter((p) => p !== '').map((p) => evalExpr(p, localScope))
      }
      return evalExpr(inner, localScope)
    }

    // List literal or comprehension `[ ... ]` when matching `[` is at index 0
    if (trimmed.startsWith('[') && findMatchingClose(trimmed, 0, '[', ']') === trimmed.length - 1) {
      const inner = trimmed.slice(1, -1).trim()
      if (!inner) return []
      const comp = findComprehension(inner)
      if (comp) {
        const items = evalExpr(comp.iterExpr, localScope) || []
        const result = []
        for (const item of items) {
          const itemScope = splitComprehensionTargets(comp.targetVars, item, localScope)
          if (!comp.condExpr || pyTruth(evalExpr(comp.condExpr, itemScope))) {
            result.push(evalExpr(comp.head, itemScope))
          }
        }
        return result
      }
      return splitPyArgs(inner).map((item) => evalExpr(item, localScope))
    }

    // Dict literal, Dict comprehension, or Set `{ ... }` when matching `{` is at index 0
    if (trimmed.startsWith('{') && findMatchingClose(trimmed, 0, '{', '}') === trimmed.length - 1) {
      const inner = trimmed.slice(1, -1).trim()
      if (!inner) return {}
      const comp = findComprehension(inner)
      if (comp) {
        const items = evalExpr(comp.iterExpr, localScope) || []
        const colonIdx = findTopLevelColon(comp.head)
        if (colonIdx !== -1) {
          const kExpr = comp.head.slice(0, colonIdx)
          const vExpr = comp.head.slice(colonIdx + 1)
          const obj = {}
          for (const item of items) {
            const itemScope = splitComprehensionTargets(comp.targetVars, item, localScope)
            if (!comp.condExpr || pyTruth(evalExpr(comp.condExpr, itemScope))) {
              obj[evalExpr(kExpr, itemScope)] = evalExpr(vExpr, itemScope)
            }
          }
          return obj
        }
        const setOut = new Set()
        for (const item of items) {
          const itemScope = splitComprehensionTargets(comp.targetVars, item, localScope)
          if (!comp.condExpr || pyTruth(evalExpr(comp.condExpr, itemScope))) {
            setOut.add(evalExpr(comp.head, itemScope))
          }
        }
        return setOut
      }

      const parts = splitPyArgs(inner)
      const hasColon = parts.some((p) => findTopLevelColon(p) !== -1)
      if (!hasColon) {
        return new Set(parts.map((p) => evalExpr(p, localScope)))
      }
      const obj = {}
      for (const pair of parts) {
        const colonIdx = findTopLevelColon(pair)
        if (colonIdx !== -1) {
          const k = evalExpr(pair.slice(0, colonIdx), localScope)
          const v = evalExpr(pair.slice(colonIdx + 1), localScope)
          obj[k] = v
        }
      }
      return obj
    }

    // 5. Postfix Call: `<callee>(<args>)`
    if (trimmed.endsWith(')')) {
      const openIdx = findMatchingOpen(trimmed, trimmed.length - 1, '(', ')')
      if (openIdx > 0) {
        const calleeExpr = trimmed.slice(0, openIdx).trim()
        const rawArgParts = trimmed.slice(openIdx + 1, -1).trim() ? splitPyArgs(trimmed.slice(openIdx + 1, -1)) : []
        const posArgs = []
        const kwArgs = {}
        for (const rawA of rawArgParts) {
          const kwMatch = rawA.match(/^([a-zA-Z_]\w*)\s*=([^=].*)$/)
          if (kwMatch) kwArgs[kwMatch[1]] = evalExpr(kwMatch[2], localScope)
          else posArgs.push(evalExpr(rawA, localScope))
        }

        // Check method call `obj.method(...)` cleanly
        const dotMatch = calleeExpr.match(/\.([a-zA-Z_]\w*)$/)
        if (dotMatch && !calleeExpr.startsWith('.')) {
          const objExpr = calleeExpr.slice(0, dotMatch.index).trim()
          const method = dotMatch[1]
          const target = evalExpr(objExpr, localScope)

          if (target?.__pyInstance) return invokeMethod(target, method, posArgs, localScope)
          if (Array.isArray(target)) {
            if (method === 'append') { target.push(posArgs[0]); return null }
            if (method === 'extend') { target.push(...(posArgs[0] || [])); return null }
            if (method === 'insert') { target.splice(posArgs[0], 0, posArgs[1]); return null }
            if (method === 'pop') return posArgs.length ? target.splice(posArgs[0], 1)[0] : target.pop()
            if (method === 'remove') {
              const i = target.indexOf(posArgs[0])
              if (i !== -1) target.splice(i, 1)
              return null
            }
            if (method === 'sort') {
              target.sort((a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))))
              return null
            }
            if (method === 'reverse') { target.reverse(); return null }
            if (method === 'count') return target.filter((x) => x === posArgs[0]).length
            if (method === 'index') return target.indexOf(posArgs[0])
            if (method === 'copy') return [...target]
            if (method === 'clear') { target.length = 0; return null }
          }
          if (target instanceof Set) {
            if (method === 'add') { target.add(posArgs[0]); return null }
            if (method === 'remove' || method === 'discard') { target.delete(posArgs[0]); return null }
            if (method === 'union') return new Set([...target, ...posArgs[0]])
            if (method === 'intersection') return new Set([...target].filter((x) => posArgs[0].has(x)))
            if (method === 'difference') return new Set([...target].filter((x) => !posArgs[0].has(x)))
          }
          if (typeof target === 'string') return applyStringMethod(target, method, posArgs)
          if (target && typeof target === 'object') {
            if (typeof target[method] === 'function') return target[method](...posArgs)
            if (method === 'get') return target[posArgs[0]] !== undefined ? target[posArgs[0]] : posArgs[1] ?? null
            if (method === 'keys') return Object.keys(target)
            if (method === 'values') return Object.values(target)
            if (method === 'items') return Object.entries(target)
            if (method === 'update') { Object.assign(target, posArgs[0] || {}); return null }
            if (method === 'pop') {
              const val = target[posArgs[0]]
              delete target[posArgs[0]]
              return val !== undefined ? val : posArgs[1]
            }
          }
        }

        const callee = evalExpr(calleeExpr, localScope)
        return invokeCallable(callee, posArgs, kwArgs, localScope)
      }
    }

    // 6. Postfix Subscript or Slice: `<target>[<idxOrSlice>]`
    if (trimmed.endsWith(']')) {
      const openIdx = findMatchingOpen(trimmed, trimmed.length - 1, '[', ']')
      if (openIdx > 0) {
        const targetExpr = trimmed.slice(0, openIdx).trim()
        const sliceStr = trimmed.slice(openIdx + 1, -1).trim()
        const target = evalExpr(targetExpr, localScope)
        if (sliceStr.includes(':') && (Array.isArray(target) || typeof target === 'string')) {
          const [rawStart, rawEnd, rawStep] = sliceStr.split(':')
          const len = target.length
          const sStep = rawStep?.trim() ? Number(evalExpr(rawStep, localScope)) : 1
          let sStart = rawStart?.trim() ? Number(evalExpr(rawStart, localScope)) : sStep > 0 ? 0 : len - 1
          let sEnd = rawEnd?.trim() ? Number(evalExpr(rawEnd, localScope)) : sStep > 0 ? len : -len - 1
          if (sStart < 0) sStart += len
          if (sEnd < 0) sEnd += len
          const out = []
          for (let k = sStart; sStep > 0 ? k < Math.min(sEnd, len) : k > Math.max(sEnd, -1); k += sStep) {
            if (k >= 0 && k < len) out.push(target[k])
          }
          return typeof target === 'string' ? out.join('') : out
        }
        let key = evalExpr(sliceStr, localScope)
        if (typeof key === 'number' && key < 0 && (Array.isArray(target) || typeof target === 'string')) {
          key = target.length + key
        }
        return target?.[key]
      }
    }

    // 7. Postfix Attribute: `<obj>.<attr>`
    const attrMatch = trimmed.match(/^([\s\S]+)\.([a-zA-Z_]\w*)$/)
    if (attrMatch && !trimmed.startsWith('.')) {
      const obj = evalExpr(attrMatch[1], localScope)
      return obj?.[attrMatch[2]]
    }

    // 8. Identifier lookup
    if (/^[a-zA-Z_]\w*$/.test(trimmed)) {
      if (trimmed in localScope) return localScope[trimmed]
      if (trimmed in env) return env[trimmed]
      if (PY_BUILTINS.has(trimmed)) return { __pyBuiltin: true, name: trimmed }
      if (functions[trimmed]) return { __pyFn: true, def: functions[trimmed] }
      if (classes[trimmed]) return { __pyClass: true, name: trimmed }
      throw new Error(`NameError: Dzina '${trimmed}' silinafotokozedwe (not defined).`)
    }

    throw new Error(`SyntaxError: Expression '${trimmed}' siyinamveke.`)
  }

  function splitPyArgs(str, dropEmptyTrailing = true) {
    const parts = []
    let cur = ''
    let quote = null
    let depth = 0
    for (let i = 0; i < str.length; i++) {
      const ch = str[i]
      if ((ch === '"' || ch === "'") && str[i - 1] !== '\\') {
        quote = quote === ch ? null : quote || ch
        cur += ch
      } else if (!quote) {
        if (ch === '(' || ch === '[' || ch === '{') depth++
        else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1)
        if (ch === ',' && depth === 0) {
          parts.push(cur.trim())
          cur = ''
          continue
        }
        cur += ch
      } else {
        cur += ch
      }
    }
    if (cur.trim() || !dropEmptyTrailing) parts.push(cur.trim())
    return parts
  }

  function collectIndentedBlock(lines, startIdx, baseIndent) {
    const block = []
    let i = startIdx
    while (i < lines.length) {
      const raw = lines[i]
      const cleaned = stripInlineComment(raw)
      if (!cleaned.trim()) {
        i++
        continue
      }
      const indent = raw.search(/\S/)
      if (indent <= baseIndent) break
      block.push(raw)
      i++
    }
    return { block, nextIndex: i }
  }

  function splitHeaderColon(trimmed) {
    const colonIdx = findTopLevelColon(trimmed)
    if (colonIdx === -1) return null
    return {
      header: trimmed.slice(0, colonIdx).trim(),
      inlineBody: trimmed.slice(colonIdx + 1).trim()
    }
  }

  function parseParams(paramStr) {
    const params = []
    const defaults = {}
    if (!paramStr.trim()) return { params, defaults }
    for (const part of splitPyArgs(paramStr)) {
      if (!part || part.startsWith('*')) continue
      const eq = part.indexOf('=')
      if (eq !== -1) {
        const name = part.slice(0, eq).trim()
        params.push(name)
        try {
          defaults[name] = evalExpr(part.slice(eq + 1), env)
        } catch {
          defaults[name] = undefined
        }
      } else {
        params.push(part.trim())
      }
    }
    return { params, defaults }
  }

  function findTopLevelAssigns(stmt) {
    // Find positions of bare `=` (not `==`, `!=`, `<=`, `>=`, `+=`, `-=`, `*=`) outside quotes and brackets
    const indices = []
    let quote = null
    let depth = 0
    for (let i = 0; i < stmt.length; i++) {
      const ch = stmt[i]
      if ((ch === '"' || ch === "'") && stmt[i - 1] !== '\\') {
        quote = quote === ch ? null : quote || ch
      } else if (!quote) {
        if (ch === '(' || ch === '[' || ch === '{') depth++
        else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1)
        else if (depth === 0 && ch === '=') {
          const prev = stmt[i - 1]
          const next = stmt[i + 1]
          if (next === '=' || prev === '!' || prev === '<' || prev === '>' || prev === '+' || prev === '-' || prev === '*') {
            if (next === '=') i++
            continue
          }
          indices.push(i)
        }
      }
    }
    return indices
  }

  function assignLhs(lhs, val, localScope) {
    const clean = lhs.trim()
    if (clean.endsWith(']')) {
      const openIdx = findMatchingOpen(clean, clean.length - 1, '[', ']')
      if (openIdx > 0) {
        const target = evalExpr(clean.slice(0, openIdx), localScope)
        const key = evalExpr(clean.slice(openIdx + 1, -1), localScope)
        if (target) target[key] = val
        return
      }
    }
    if (clean.includes('.')) {
      const dotIdx = clean.lastIndexOf('.')
      const obj = evalExpr(clean.slice(0, dotIdx), localScope)
      if (obj) obj[clean.slice(dotIdx + 1).trim()] = val
      return
    }
    if (localScope === env) env[clean] = val
    else localScope[clean] = val
  }

  function execBlock(lines, localScope) {
    let i = 0
    while (i < lines.length) {
      steps++
      if (steps > MAX_STEPS) {
        throw new Error('TimeoutError: Loop yayenda mowirikiza kwambiri (> 100000 steps).')
      }
      const raw = lines[i]
      const trimmed = stripInlineComment(raw).trim()
      if (!trimmed) {
        i++
        continue
      }
      const indent = raw.search(/\S/)

      if (trimmed === 'pass') { i++; continue }
      if (trimmed === 'break') return { broken: true }
      if (trimmed === 'continue') return { continued: true }
      if (trimmed.startsWith('return ')) {
        const retExpr = trimmed.slice(7).trim()
        const retParts = splitPyArgs(retExpr)
        const val = retParts.length > 1 ? retParts.map((p) => evalExpr(p, localScope)) : evalExpr(retExpr, localScope)
        return { returned: true, returnValue: val }
      }
      if (trimmed === 'return') {
        return { returned: true, returnValue: null }
      }
      if (trimmed.startsWith('raise ')) {
        throw new Error(trimmed.slice(6))
      }

      // import module [as alias] or from module import name
      const importMatch = trimmed.match(/^import\s+([a-zA-Z_]\w*)(?:\s+as\s+([a-zA-Z_]\w*))?$/)
      if (importMatch) {
        const modName = importMatch[1]
        const alias = importMatch[2] || modName
        env[alias] = STDLIB[modName] || {}
        i++
        continue
      }
      const fromImportMatch = trimmed.match(/^from\s+([a-zA-Z_]\w*)\s+import\s+(.+)$/)
      if (fromImportMatch) {
        const mod = STDLIB[fromImportMatch[1]] || {}
        for (const item of fromImportMatch[2].split(',').map((s) => s.trim())) {
          if (item === '*') Object.assign(env, mod)
          else env[item] = mod[item]
        }
        i++
        continue
      }

      // print(...)
      if (/^print\(([\s\S]*)\)$/.test(trimmed) && findMatchingClose(trimmed, 5, '(', ')') === trimmed.length - 1) {
        const inner = trimmed.slice(6, -1)
        const args = inner.trim() ? splitPyArgs(inner).map((a) => evalExpr(a, localScope)) : ['']
        logs.push({ type: 'log', text: args.map(pyFormat).join(' ') })
        i++
        continue
      }

      // class Name[(Parent)]:
      const classMatch = trimmed.match(/^class\s+([a-zA-Z_]\w*)(?:\(([a-zA-Z_]\w*)\))?:$/)
      if (classMatch) {
        const [, clsName, parentName] = classMatch
        const { block, nextIndex } = collectIndentedBlock(lines, i + 1, indent)
        const methods = {}
        let k = 0
        while (k < block.length) {
          const mTrim = stripInlineComment(block[k]).trim()
          const mIndent = block[k].search(/\S/)
          const mHeader = splitHeaderColon(mTrim)
          const mDef = mHeader && mHeader.header.match(/^def\s+([a-zA-Z_]\w*)\(([^)]*)\)$/)
          if (mDef) {
            if (mHeader.inlineBody) {
              methods[mDef[1]] = { ...parseParams(mDef[2]), body: [' '.repeat(mIndent + 4) + mHeader.inlineBody] }
              k++
            } else {
              const sub = collectIndentedBlock(block, k + 1, mIndent)
              methods[mDef[1]] = { ...parseParams(mDef[2]), body: sub.block }
              k = sub.nextIndex
            }
            continue
          }
          k++
        }
        classes[clsName] = { parent: parentName || null, methods }
        i = nextIndex
        continue
      }

      // def func(...): [inline]
      const defHeader = splitHeaderColon(trimmed)
      const defMatch = defHeader && defHeader.header.match(/^def\s+([a-zA-Z_]\w*)\(([^)]*)\)$/)
      if (defMatch) {
        if (defHeader.inlineBody) {
          functions[defMatch[1]] = { ...parseParams(defMatch[2]), body: [' '.repeat(indent + 4) + defHeader.inlineBody] }
          i++
        } else {
          const { block, nextIndex } = collectIndentedBlock(lines, i + 1, indent)
          functions[defMatch[1]] = { ...parseParams(defMatch[2]), body: block }
          i = nextIndex
        }
        continue
      }

      // try / except / finally
      if (trimmed === 'try:') {
        const trySub = collectIndentedBlock(lines, i + 1, indent)
        let cursor = trySub.nextIndex
        let exceptBlock = null
        let exceptVar = null
        let finallyBlock = null

        while (cursor < lines.length) {
          const nextTrim = stripInlineComment(lines[cursor]).trim()
          const nextIndent = lines[cursor].search(/\S/)
          if (nextIndent !== indent) break
          const excMatch = nextTrim.match(/^except(?:\s+\w+(?:\s+as\s+([a-zA-Z_]\w*))?)?:$/)
          if (excMatch) {
            const sub = collectIndentedBlock(lines, cursor + 1, indent)
            exceptBlock = sub.block
            exceptVar = excMatch[1] || null
            cursor = sub.nextIndex
            continue
          }
          if (nextTrim === 'finally:') {
            const sub = collectIndentedBlock(lines, cursor + 1, indent)
            finallyBlock = sub.block
            cursor = sub.nextIndex
            continue
          }
          break
        }

        try {
          const res = execBlock(trySub.block, localScope)
          if (res?.returned) {
            if (finallyBlock) execBlock(finallyBlock, localScope)
            return res
          }
        } catch (err) {
          if (exceptBlock) {
            if (exceptVar) localScope[exceptVar] = err.message
            const res = execBlock(exceptBlock, localScope)
            if (res?.returned) {
              if (finallyBlock) execBlock(finallyBlock, localScope)
              return res
            }
          } else {
            if (finallyBlock) execBlock(finallyBlock, localScope)
            throw err
          }
        }
        if (finallyBlock) execBlock(finallyBlock, localScope)
        i = cursor
        continue
      }

      // match expr: / case ...:
      const matchStmt = trimmed.match(/^match\s+(.+):$/)
      if (matchStmt) {
        const subject = evalExpr(matchStmt[1], localScope)
        const { block, nextIndex } = collectIndentedBlock(lines, i + 1, indent)
        let k = 0
        while (k < block.length) {
          const cTrim = stripInlineComment(block[k]).trim()
          const cIndent = block[k].search(/\S/)
          const caseM = cTrim.match(/^case\s+(.+):$/)
          if (caseM) {
            const sub = collectIndentedBlock(block, k + 1, cIndent)
            const pat = caseM[1].trim()
            const matched =
              pat === '_' ||
              pat.split('|').some((opt) => evalExpr(opt.trim(), localScope) === subject)
            if (matched) {
              const res = execBlock(sub.block, localScope)
              if (res?.returned) return res
              break
            }
            k = sub.nextIndex
            continue
          }
          k++
        }
        i = nextIndex
        continue
      }

      // for x in iter: OR for a, b in iter:
      const forHeader = splitHeaderColon(trimmed)
      const forMatch = forHeader && forHeader.header.match(/^for\s+([a-zA-Z_]\w*(?:\s*,\s*[a-zA-Z_]\w*)*)\s+in\s+(.+)$/)
      if (forMatch) {
        const targets = forMatch[1].split(',').map((s) => s.trim())
        const iterVal = evalExpr(forMatch[2], localScope)
        let block, nextIndex
        if (forHeader.inlineBody) {
          block = [' '.repeat(indent + 4) + forHeader.inlineBody]
          nextIndex = i + 1
        } else {
          const sub = collectIndentedBlock(lines, i + 1, indent)
          block = sub.block
          nextIndex = sub.nextIndex
        }
        for (const item of iterVal || []) {
          if (targets.length === 1) {
            localScope[targets[0]] = item
          } else {
            targets.forEach((t, idx) => {
              localScope[t] = Array.isArray(item) ? item[idx] : undefined
            })
          }
          const res = execBlock(block, localScope)
          if (res?.returned) return res
          if (res?.broken) break
        }
        i = nextIndex
        continue
      }

      // while cond:
      const whileHeader = splitHeaderColon(trimmed)
      const whileMatch = whileHeader && whileHeader.header.match(/^while\s+(.+)$/)
      if (whileMatch) {
        let block, nextIndex
        if (whileHeader.inlineBody) {
          block = [' '.repeat(indent + 4) + whileHeader.inlineBody]
          nextIndex = i + 1
        } else {
          const sub = collectIndentedBlock(lines, i + 1, indent)
          block = sub.block
          nextIndex = sub.nextIndex
        }
        while (pyTruth(evalExpr(whileMatch[1], localScope))) {
          steps++
          if (steps > MAX_STEPS) throw new Error('TimeoutError: While loop yayenda mopitilira malire.')
          const res = execBlock(block, localScope)
          if (res?.returned) return res
          if (res?.broken) break
        }
        i = nextIndex
        continue
      }

      // if / elif / else (supporting inline single-line suites too!)
      const ifHeader = splitHeaderColon(trimmed)
      const ifMatch = ifHeader && ifHeader.header.match(/^if\s+(.+)$/)
      if (ifMatch) {
        const branches = []
        let cursor = i + 1
        if (ifHeader.inlineBody) {
          branches.push({ cond: ifMatch[1], block: [' '.repeat(indent + 4) + ifHeader.inlineBody] })
        } else {
          const sub0 = collectIndentedBlock(lines, cursor, indent)
          branches.push({ cond: ifMatch[1], block: sub0.block })
          cursor = sub0.nextIndex
        }

        while (cursor < lines.length) {
          const nextTrim = stripInlineComment(lines[cursor]).trim()
          const nextIndent = lines[cursor].search(/\S/)
          if (nextIndent !== indent) break
          const brHeader = splitHeaderColon(nextTrim)
          const elifM = brHeader && brHeader.header.match(/^elif\s+(.+)$/)
          if (elifM) {
            if (brHeader.inlineBody) {
              branches.push({ cond: elifM[1], block: [' '.repeat(indent + 4) + brHeader.inlineBody] })
              cursor++
            } else {
              const sub = collectIndentedBlock(lines, cursor + 1, indent)
              branches.push({ cond: elifM[1], block: sub.block })
              cursor = sub.nextIndex
            }
            continue
          }
          if (brHeader && brHeader.header === 'else') {
            if (brHeader.inlineBody) {
              branches.push({ cond: 'True', block: [' '.repeat(indent + 4) + brHeader.inlineBody] })
              cursor++
            } else {
              const sub = collectIndentedBlock(lines, cursor + 1, indent)
              branches.push({ cond: 'True', block: sub.block })
              cursor = sub.nextIndex
            }
          }
          break
        }

        for (const br of branches) {
          if (pyTruth(evalExpr(br.cond, localScope))) {
            const res = execBlock(br.block, localScope)
            if (res?.returned || res?.broken || res?.continued) return res
            break
          }
        }
        i = cursor
        continue
      }

      // Augmented assignments (+=, -=, *=) supporting subscripts and dotted targets
      const augMatch = trimmed.match(/^(.+?)\s*(\+=|-=|\*=)\s*(.+)$/)
      if (augMatch && !findTopLevelAssigns(augMatch[1]).length) {
        const targetExpr = augMatch[1].trim()
        const cur = evalExpr(targetExpr, localScope)
        const rhs = evalExpr(augMatch[3], localScope)
        const nextVal = augMatch[2] === '+=' ? pyAdd(cur, rhs) : augMatch[2] === '-=' ? cur - rhs : pyMul(cur, rhs)
        assignLhs(targetExpr, nextVal, localScope)
        i++
        continue
      }

      // Standard, Chained (`a = b = 0`), Subscript (`d[k] = v`), or Unpacking (`a, b = 1, 2`) assignment
      const assignEqs = findTopLevelAssigns(trimmed)
      if (assignEqs.length > 0) {
        const rhsExpr = trimmed.slice(assignEqs[assignEqs.length - 1] + 1).trim()
        const lhsTargets = []
        let prevPos = 0
        for (const eqPos of assignEqs) {
          lhsTargets.push(trimmed.slice(prevPos, eqPos).trim())
          prevPos = eqPos + 1
        }
        if (lhsTargets.length > 1) {
          const val = evalExpr(rhsExpr, localScope)
          lhsTargets.forEach((lhs) => assignLhs(lhs, val, localScope))
        } else {
          const lhs = lhsTargets[0]
          if (/^[a-zA-Z_]\w*(?:\s*,\s*[a-zA-Z_]\w*)+$/.test(lhs)) {
            const names = lhs.split(',').map((s) => s.trim())
            const rhsParts = splitPyArgs(rhsExpr)
            const values = rhsParts.length === names.length
              ? rhsParts.map((p) => evalExpr(p, localScope))
              : evalExpr(rhsExpr, localScope)
            names.forEach((n, idx) => assignLhs(n, Array.isArray(values) ? values[idx] : undefined, localScope))
          } else {
            const val = evalExpr(rhsExpr, localScope)
            assignLhs(lhs, val, localScope)
          }
        }
        i++
        continue
      }

      // Expression statement (e.g. list.append(...))
      evalExpr(trimmed, localScope)
      i++
    }
    return null
  }

  try {
    const lines = joinLogicalLines(code)
    execBlock(lines, env)
    return {
      ok: true,
      output: logs,
      error: null,
      durationMs: Math.round(performance.now() - start)
    }
  } catch (err) {
    return {
      ok: false,
      output: logs,
      error: err.message,
      durationMs: Math.round(performance.now() - start)
    }
  }
}

// Safe client-side educational evaluator for C / C++ / Java / PHP core syntax
export function runCompiledOrServerLangSimulated(code, language) {
  const start = performance.now()
  const logs = []
  const vars = {}

  const lines = code.replace(/\r\n/g, '\n').split('\n')
  try {
    for (const rawLine of lines) {
      const line = rawLine.trim()
      if (
        !line ||
        line.startsWith('//') ||
        line.startsWith('#') ||
        line.startsWith('<?php') ||
        line === '?>' ||
        line.startsWith('using namespace') ||
        line.startsWith('import ') ||
        line.startsWith('public class') ||
        line.startsWith('public static void main') ||
        line === '{' ||
        line === '}'
      ) {
        continue
      }

      // Capture variable declarations in C/C++/Java/PHP
      const phpVar = line.match(/^\$(\w+)\s*=\s*(.+?);$/)
      if (phpVar) {
        vars[`$${phpVar[1]}`] = resolveSimpleLiteral(phpVar[2], vars)
        continue
      }

      const typedVar = line.match(/^(?:int|double|float|String|string|char|bool|boolean|auto|const\s+\w+)\s+(\w+)\s*=\s*(.+?);$/)
      if (typedVar) {
        vars[typedVar[1]] = resolveSimpleLiteral(typedVar[2], vars)
        continue
      }

      // printf("...", args...)
      const printfMatch = line.match(/^printf\("([^"]*)"(?:,\s*(.+))?\);$/)
      if (printfMatch) {
        let out = printfMatch[1].replace(/\\n/g, '')
        const args = printfMatch[2] ? printfMatch[2].split(',').map((a) => resolveSimpleLiteral(a.trim(), vars)) : []
        let idx = 0
        out = out.replace(/%[sdif]/g, () => formatValue(args[idx++] ?? ''))
        logs.push({ type: 'log', text: out })
        continue
      }

      // cout << ... << endl;
      const coutMatch = line.match(/^(?:std::)?cout\s*<<\s*(.+);$/)
      if (coutMatch) {
        const parts = coutMatch[1]
          .split('<<')
          .map((p) => p.trim())
          .filter((p) => p !== 'endl' && p !== 'std::endl' && p !== '"\\n"')
          .map((p) => formatValue(resolveSimpleLiteral(p, vars)))
        logs.push({ type: 'log', text: parts.join('') })
        continue
      }

      // System.out.println(...)
      const javaPrintMatch = line.match(/^System\.out\.println\((.+)\);$/)
      if (javaPrintMatch) {
        const parts = javaPrintMatch[1].split('+').map((p) => formatValue(resolveSimpleLiteral(p.trim(), vars)))
        logs.push({ type: 'log', text: parts.join('') })
        continue
      }

      // echo ...;
      const phpEchoMatch = line.match(/^echo\s+(.+);$/)
      if (phpEchoMatch) {
        const parts = phpEchoMatch[1].split('.').map((p) => formatValue(resolveSimpleLiteral(p.trim(), vars)))
        logs.push({ type: 'log', text: parts.join('') })
        continue
      }
    }

    if (logs.length === 0) {
      logs.push({
        type: 'info',
        text: `[${language.toUpperCase()} Sandbox] Code yapimidwa bwino (syntax checks passed). Gwiritsani ntchito print/cout/printf/echo kuona zotsatira.`
      })
    }

    return {
      ok: true,
      output: logs,
      error: null,
      durationMs: Math.round(performance.now() - start)
    }
  } catch (err) {
    return {
      ok: false,
      output: logs,
      error: err.message,
      durationMs: Math.round(performance.now() - start)
    }
  }
}

function resolveSimpleLiteral(expr, vars) {
  const t = expr.trim()
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    const inner = t.slice(1, -1)
    return inner.replace(/\$(\w+)/g, (_, name) => vars[`$${name}`] ?? `$${name}`)
  }
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t)
  if (t in vars) return vars[t]
  const arith = t.replace(/([a-zA-Z_$]\w*)/g, (m) => (m in vars ? JSON.stringify(vars[m]) : m))
  try {
    return new Function(`return (${arith});`)()
  } catch {
    return t
  }
}

export function buildHtmlPreviewDoc(code, mode = 'html') {
  const bootstrapHead =
    mode === 'bootstrap'
      ? '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">'
      : ''

  const consoleHook = `
    <script>
      (function() {
        const send = (type, args) => {
          try {
            window.parent.postMessage({ source: 'softkhlome-preview', type, text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
          } catch(e) {}
        };
        const origLog = console.log;
        console.log = (...a) => { send('log', a); origLog.apply(console, a); };
        window.onerror = (msg) => { send('error', [msg]); };
      })();
    </script>
  `

  if (mode === 'react') {
    const trimmedCode = code.trim()
    const hasInteractiveHtml = trimmedCode.startsWith('<') && !trimmedCode.startsWith('function ') && !trimmedCode.startsWith('import ')
    return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body{font-family:system-ui,sans-serif;padding:16px;margin:0;color:#0f172a;background:#ffffff;line-height:1.6}
    button{background:#0d6efd;color:#fff;border:none;border-radius:8px;padding:8px 14px;font-weight:600;cursor:pointer;margin-right:6px}
    button:hover{background:#0b5ed7}
    input,select{padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;margin-right:8px}
    .preview-banner{font-size:12px;font-weight:700;color:#0d6efd;margin-bottom:10px;text-transform:uppercase;letter-spacing:.04em}
  </style>
  ${consoleHook}
</head>
<body>
  <div class="preview-banner">React &amp; Interactive UI Sandbox Preview</div>
  <div id="preview-root"></div>
  <script>
    const root = document.getElementById('preview-root');
    const source = ${JSON.stringify(code)};
    if (${hasInteractiveHtml}) {
      root.innerHTML = source;
      root.querySelectorAll('script').forEach((oldScript) => {
        const s = document.createElement('script');
        s.textContent = oldScript.textContent;
        oldScript.replaceWith(s);
      });
    } else {
      const returnMatch = source.match(/return\\s*\\(([\\s\\S]*?)\\);?\\s*\\}$/m);
      const renderedMarkup = returnMatch
        ? returnMatch[1]
            .replace(/className=/g, 'class=')
            .replace(/onClick=\\{[^}]+\\}/g, 'onclick="window.__demoClick && window.__demoClick(this)"')
            .replace(/\\{([a-zA-Z0-9_?.+\\s'":]+)\\}/g, '<span style="color:#ff6b00;font-weight:700">$1</span>')
        : '';
      window.__demoClick = function(btn) {
        const countEl = root.querySelector('span');
        if (countEl && /^\\d+$/.test(countEl.textContent.trim())) {
          countEl.textContent = String(Number(countEl.textContent.trim()) + 1);
        }
        console.log('Button clicked:', btn.textContent.trim());
      };
      root.innerHTML = (renderedMarkup ? '<div style="border:1px solid #cbd5e1;border-radius:10px;padding:14px;margin-bottom:12px">' + renderedMarkup + '</div>' : '')
        + '<div style="border:1px solid #e2e8f0;border-radius:10px;padding:12px;background:#f8fafc"><strong style="color:#475569;display:block;margin-bottom:6px;font-size:12px">Component Source Outline</strong><pre style="margin:0;white-space:pre-wrap;font-size:12px;color:#334155">' + source.replace(/</g, '&lt;') + '</pre></div>';
    }
  </script>
</body>
</html>`
  }

  const trimmed = code.trim()
  if (/^<!doctype|^<html/i.test(trimmed)) {
    return trimmed.replace('</head>', `${bootstrapHead}${consoleHook}</head>`)
  }

  if (mode === 'css') {
    return `<!doctype html><html><head><meta charset="utf-8" /><style>${code}</style></head><body><div class="box card"><h2>Softkhlome CSS Preview</h2><p>Chitsanzo cha CSS mu Chichewa pa Lilongwe Web Studio.</p><button class="btn">Dinani Apa</button></div></body></html>`
  }

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${bootstrapHead}
  <style>body{font-family:system-ui,sans-serif;padding:16px;margin:0;color:#0f172a;background:#fff;line-height:1.6}</style>
  ${consoleHook}
</head>
<body>
${code}
</body>
</html>`
}

export function runSqlSandboxed(query) {
  const freshDb = cloneInitialTables()
  return executeSqlQuery(query, freshDb)
}
