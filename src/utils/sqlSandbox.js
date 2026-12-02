// Safe, deterministic in-browser Relational SQL Sandbox pre-seeded with Malawian datasets.
// Runs purely on in-memory JavaScript tables without external servers or WASM fetch risk.

const INITIAL_TABLES = {
  ophunzira: {
    label: 'ophunzira (Students in Lilongwe / Blantyre)',
    columns: ['id', 'dzina', 'mzinda', 'kalasi', 'mphambu'],
    rows: [
      { id: 1, dzina: 'Chisomo Banda', mzinda: 'Lilongwe', kalasi: 'Form 4', mphambu: 88 },
      { id: 2, dzina: 'Tiwonge Phiri', mzinda: 'Blantyre', kalasi: 'Form 4', mphambu: 92 },
      { id: 3, dzina: 'Kondwani Mwale', mzinda: 'Mzuzu', kalasi: 'Form 3', mphambu: 76 },
      { id: 4, dzina: 'Mphatso Nkhoma', mzinda: 'Lilongwe', kalasi: 'Form 3', mphambu: 84 },
      { id: 5, dzina: 'Tadala Gondwe', mzinda: 'Zomba', kalasi: 'Form 4', mphambu: 95 },
      { id: 6, dzina: 'Dalitso Kamanga', mzinda: 'Lilongwe', kalasi: 'Form 2', mphambu: 69 }
    ]
  },
  malonda: {
    label: 'malonda (Shop Sales in MWK)',
    columns: ['id', 'ophunzira_id', 'chinthu', 'mtengo_mwk', 'dziko_tsiku'],
    rows: [
      { id: 1, ophunzira_id: 1, chinthu: 'Notebook A4', mtengo_mwk: 3500, dziko_tsiku: '2026-11-01' },
      { id: 2, ophunzira_id: 2, chinthu: 'USB Drive 32GB', mtengo_mwk: 14500, dziko_tsiku: '2026-11-02' },
      { id: 3, ophunzira_id: 1, chinthu: 'Ballpoint Pack', mtengo_mwk: 2800, dziko_tsiku: '2026-11-03' },
      { id: 4, ophunzira_id: 4, chinthu: 'Scientific Calculator', mtengo_mwk: 22000, dziko_tsiku: '2026-11-05' },
      { id: 5, ophunzira_id: 5, chinthu: 'Python Guide Book', mtengo_mwk: 18500, dziko_tsiku: '2026-11-08' }
    ]
  },
  zaulimi: {
    label: 'zaulimi (Agricultural Harvest Records)',
    columns: ['id', 'mbeu', 'boma', 'matumba_50kg', 'chaka'],
    rows: [
      { id: 1, mbeu: 'Chimanga', boma: 'Kasungu', matumba_50kg: 140, chaka: 2026 },
      { id: 2, mbeu: 'Soya', boma: 'Lilongwe', matumba_50kg: 85, chaka: 2026 },
      { id: 3, mbeu: 'Mtedza', boma: 'Mchinji', matumba_50kg: 62, chaka: 2026 },
      { id: 4, mbeu: 'Mpunga', boma: 'Karonga', matumba_50kg: 190, chaka: 2026 }
    ]
  }
}

export function cloneInitialTables() {
  const copy = {}
  for (const [k, v] of Object.entries(INITIAL_TABLES)) {
    copy[k] = {
      label: v.label,
      columns: [...v.columns],
      rows: v.rows.map((r) => ({ ...r }))
    }
  }
  return copy
}

function parseValue(raw) {
  const trimmed = raw.trim()
  if (
    (trimmed.startsWith("'") && trimmed.endsWith("'")) ||
    (trimmed.startsWith('"') && trimmed.endsWith('"'))
  ) {
    return trimmed.slice(1, -1)
  }
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed)
  if (trimmed.toLowerCase() === 'null') return null
  if (trimmed.toLowerCase() === 'true') return true
  if (trimmed.toLowerCase() === 'false') return false
  return trimmed
}

function splitTopLevelCommas(str) {
  const parts = []
  let current = ''
  let quote = null
  let depth = 0
  for (let i = 0; i < str.length; i++) {
    const ch = str[i]
    if ((ch === "'" || ch === '"') && str[i - 1] !== '\\') {
      quote = quote === ch ? null : quote || ch
      current += ch
    } else if (!quote) {
      if (ch === '(') depth++
      else if (ch === ')') depth = Math.max(0, depth - 1)
      if (ch === ',' && depth === 0) {
        parts.push(current.trim())
        current = ''
        continue
      }
      current += ch
    } else {
      current += ch
    }
  }
  if (current.trim()) parts.push(current.trim())
  return parts
}

function evaluateCondition(row, whereClause) {
  if (!whereClause) return true
  // Support AND / OR cleanly
  const orGroups = whereClause.split(/\s+OR\s+/i)
  return orGroups.some((group) => {
    const andParts = group.split(/\s+AND\s+/i)
    return andParts.every((cond) => {
      const trimmed = cond.trim()
      const likeMatch = trimmed.match(/^([\w.]+)\s+LIKE\s+(['"].*?['"])$/i)
      if (likeMatch) {
        const col = likeMatch[1].split('.').pop()
        const pattern = parseValue(likeMatch[2]).toString().replace(/%/g, '.*').replace(/_/g, '.')
        const val = String(row[col] ?? '')
        return new RegExp(`^${pattern}$`, 'i').test(val)
      }
      const inMatch = trimmed.match(/^([\w.]+)\s+IN\s*\((.+)\)$/i)
      if (inMatch) {
        const col = inMatch[1].split('.').pop()
        const vals = splitTopLevelCommas(inMatch[2]).map(parseValue)
        return vals.includes(row[col])
      }
      const opMatch = trimmed.match(/^([\w.]+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/)
      if (!opMatch) return true
      const col = opMatch[1].split('.').pop()
      const op = opMatch[2]
      const target = parseValue(opMatch[3])
      const actual = row[col]
      if (op === '=') return actual == target
      if (op === '!=' || op === '<>') return actual != target
      if (op === '>') return Number(actual) > Number(target)
      if (op === '<') return Number(actual) < Number(target)
      if (op === '>=') return Number(actual) >= Number(target)
      if (op === '<=') return Number(actual) <= Number(target)
      return true
    })
  })
}

export function executeSqlQuery(rawQuery, dbState = cloneInitialTables()) {
  const statements = rawQuery
    .split(';')
    .map((s) =>
      s
        .split('\n')
        .filter((line) => !line.trim().startsWith('--'))
        .join('\n')
        .trim()
    )
    .filter(Boolean)

  if (statements.length === 0) {
    return {
      ok: false,
      error: 'Palibe lamulo la SQL lomwe linalembedwa. Lembani monga: SELECT * FROM ophunzira;',
      tables: dbState
    }
  }

  let lastResult = null
  const logs = []

  try {
    for (const stmt of statements) {
      const clean = stmt.replace(/\s+/g, ' ').trim()

      if (/^SHOW TABLES$/i.test(clean)) {
        const cols = ['table_name', 'row_count']
        const rows = Object.entries(dbState).map(([name, tbl]) => ({
          table_name: name,
          row_count: tbl.rows.length
        }))
        lastResult = { columns: cols, rows, message: `Matebulo ${rows.length} apezeka.` }
        continue
      }

      const createMatch = clean.match(/^CREATE TABLE(?:\s+IF NOT EXISTS)?\s+(\w+)\s*\((.+)\)$/i)
      if (createMatch) {
        const tableName = createMatch[1].toLowerCase()
        const colDefs = splitTopLevelCommas(createMatch[2]).map((def) => def.trim().split(/\s+/)[0])
        dbState[tableName] = { label: tableName, columns: colDefs, rows: [] }
        logs.push(`Tebulo la "${tableName}" lapangidwa bwino (${colDefs.join(', ')}).`)
        lastResult = { columns: ['status'], rows: [{ status: logs[logs.length - 1] }], message: logs[logs.length - 1] }
        continue
      }

      const insertMatch = clean.match(/^INSERT INTO\s+(\w+)\s*\(([^)]+)\)\s*VALUES\s*(.+)$/i)
      if (insertMatch) {
        const tableName = insertMatch[1].toLowerCase()
        const table = dbState[tableName]
        if (!table) throw new Error(`Tebulo la "${tableName}" silinapezeke mu database.`)
        const cols = splitTopLevelCommas(insertMatch[2])
        const tupleMatches = [...insertMatch[3].matchAll(/\(([^)]+)\)/g)]
        if (tupleMatches.length === 0) throw new Error('Lembani zinthu mkati mwa VALUES (...).')
        for (const tm of tupleMatches) {
          const vals = splitTopLevelCommas(tm[1]).map(parseValue)
          const row = {}
          table.columns.forEach((c) => {
            row[c] = null
          })
          cols.forEach((c, idx) => {
            row[c.trim()] = vals[idx] !== undefined ? vals[idx] : null
          })
          table.rows.push(row)
        }
        const msg = `Mizere ${tupleMatches.length} yaikidwa mu tebulo "${tableName}".`
        logs.push(msg)
        lastResult = { columns: table.columns, rows: table.rows, message: msg }
        continue
      }

      const updateMatch = clean.match(/^UPDATE\s+(\w+)\s+SET\s+(.+?)(?:\s+WHERE\s+(.+))?$/i)
      if (updateMatch) {
        const tableName = updateMatch[1].toLowerCase()
        const table = dbState[tableName]
        if (!table) throw new Error(`Tebulo la "${tableName}" silinapezeke.`)
        const assignments = splitTopLevelCommas(updateMatch[2]).map((pair) => {
          const [k, ...rest] = pair.split('=')
          return [k.trim(), parseValue(rest.join('='))]
        })
        let count = 0
        table.rows = table.rows.map((r) => {
          if (evaluateCondition(r, updateMatch[3])) {
            count++
            const updated = { ...r }
            assignments.forEach(([k, v]) => {
              updated[k] = v
            })
            return updated
          }
          return r
        })
        const msg = `Mizere ${count} yasinthidwa mu "${tableName}".`
        logs.push(msg)
        lastResult = { columns: table.columns, rows: table.rows, message: msg }
        continue
      }

      const deleteMatch = clean.match(/^DELETE FROM\s+(\w+)(?:\s+WHERE\s+(.+))?$/i)
      if (deleteMatch) {
        const tableName = deleteMatch[1].toLowerCase()
        const table = dbState[tableName]
        if (!table) throw new Error(`Tebulo la "${tableName}" silinapezeke.`)
        const before = table.rows.length
        table.rows = deleteMatch[2] ? table.rows.filter((r) => !evaluateCondition(r, deleteMatch[2])) : []
        const removed = before - table.rows.length
        const msg = `Mizere ${removed} yachotsedwa kuchoka ku "${tableName}".`
        logs.push(msg)
        lastResult = { columns: table.columns, rows: table.rows, message: msg }
        continue
      }

      // SELECT parsing (supports 0, 1, or multiple sequential INNER/LEFT JOIN clauses)
      const selectMatch = clean.match(
        /^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+(\w+)(?:\s+(?:AS\s+)?(\w+))?((?:\s+(?:(?:INNER|LEFT)\s+)?JOIN\s+\w+(?:\s+(?:AS\s+)?\w+)?\s+ON\s+[\w.]+\s*=\s*[\w.]+)*)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP BY\s+([\w.,\s]+?))?(?:\s+ORDER BY\s+([\w.]+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i
      )

      if (!selectMatch) {
        throw new Error(
          `SQL syntax siyinamveke: "${clean}". Gwiritsani ntchito SELECT, INSERT INTO, UPDATE, DELETE, CREATE TABLE, kapena SHOW TABLES.`
        )
      }

      const [
        ,
        distinctFlag,
        selectListRaw,
        fromTableRaw,
        ,
        joinsRaw,
        whereClause,
        groupByRaw,
        orderColRaw,
        orderDir,
        limitRaw
      ] = selectMatch

      const baseName = fromTableRaw.toLowerCase()
      const baseTable = dbState[baseName]
      if (!baseTable) {
        throw new Error(`Tebulo la "${baseName}" silinapezeke. Yesani SHOW TABLES kuona matebulo omwe alipo.`)
      }

      let workingRows = baseTable.rows.map((r) => ({ ...r }))

      if (joinsRaw && joinsRaw.trim()) {
        const joinRegex = /(?:(INNER|LEFT)\s+)?JOIN\s+(\w+)(?:\s+(?:AS\s+)?(\w+))?\s+ON\s+([\w.]+)\s*=\s*([\w.]+)/gi
        for (const jm of joinsRaw.matchAll(joinRegex)) {
          const effectiveJoin = (jm[1] || 'INNER').toUpperCase()
          const joinName = jm[2].toLowerCase()
          const joinTable = dbState[joinName]
          if (!joinTable) throw new Error(`Tebulo la JOIN "${joinName}" silinapezeke.`)

          const leftKey = jm[4].split('.').pop()
          const rightKey = jm[5].split('.').pop()
          const joined = []

          for (const lRow of workingRows) {
            let matched = false
            for (const rRow of joinTable.rows) {
              if (lRow[leftKey] == rRow[rightKey] || lRow[rightKey] == rRow[leftKey]) {
                matched = true
                joined.push({ ...rRow, ...lRow })
              }
            }
            if (!matched && effectiveJoin === 'LEFT') {
              joined.push({ ...lRow })
            }
          }
          workingRows = joined
        }
      }

      if (whereClause) {
        workingRows = workingRows.filter((r) => evaluateCondition(r, whereClause))
      }

      const selectItems = splitTopLevelCommas(selectListRaw)
      const hasAggregates = selectItems.some((item) => /^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(item))

      let outputCols = []
      let outputRows = []

      if (groupByRaw || hasAggregates) {
        const groupCols = groupByRaw ? splitTopLevelCommas(groupByRaw).map((c) => c.split('.').pop()) : []
        const groups = new Map()
        for (const r of workingRows) {
          const key = groupCols.map((c) => r[c]).join('||')
          if (!groups.has(key)) groups.set(key, [])
          groups.get(key).push(r)
        }
        if (groups.size === 0 && groupCols.length === 0) {
          groups.set('all', [])
        }

        for (const [, groupRows] of groups.entries()) {
          const out = {}
          for (const expr of selectItems) {
            const aliasMatch = expr.match(/^(.+?)\s+AS\s+(\w+)$/i)
            const rawExpr = aliasMatch ? aliasMatch[1].trim() : expr.trim()
            const outName = aliasMatch ? aliasMatch[2].trim() : rawExpr

            const aggMatch = rawExpr.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*([\w.*]+)\s*\)$/i)
            if (aggMatch) {
              const fn = aggMatch[1].toUpperCase()
              const targetCol = aggMatch[2].split('.').pop()
              if (fn === 'COUNT') {
                out[outName] = targetCol === '*' ? groupRows.length : groupRows.filter((gr) => gr[targetCol] != null).length
              } else {
                const nums = groupRows.map((gr) => Number(gr[targetCol])).filter((n) => !Number.isNaN(n))
                if (fn === 'SUM') out[outName] = nums.reduce((a, b) => a + b, 0)
                else if (fn === 'AVG') out[outName] = nums.length ? Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2)) : 0
                else if (fn === 'MIN') out[outName] = nums.length ? Math.min(...nums) : null
                else if (fn === 'MAX') out[outName] = nums.length ? Math.max(...nums) : null
              }
            } else {
              const colName = rawExpr.split('.').pop()
              out[outName] = groupRows[0] ? groupRows[0][colName] : null
            }
          }
          outputRows.push(out)
        }
        outputCols = outputRows[0] ? Object.keys(outputRows[0]) : selectItems
      } else {
        if (selectItems.length === 1 && selectItems[0] === '*') {
          outputCols = workingRows[0] ? Object.keys(workingRows[0]) : baseTable.columns
          outputRows = workingRows
        } else {
          outputRows = workingRows.map((r) => {
            const projected = {}
            for (const expr of selectItems) {
              const aliasMatch = expr.match(/^(.+?)\s+AS\s+(\w+)$/i)
              const rawExpr = aliasMatch ? aliasMatch[1].trim() : expr.trim()
              const colName = rawExpr.split('.').pop()
              const outName = aliasMatch ? aliasMatch[2].trim() : colName
              projected[outName] = r[colName]
            }
            return projected
          })
          outputCols = outputRows[0]
            ? Object.keys(outputRows[0])
            : selectItems.map((e) => e.split(/\s+AS\s+/i).pop().split('.').pop().trim())
        }
      }

      if (distinctFlag) {
        const seen = new Set()
        outputRows = outputRows.filter((r) => {
          const sig = JSON.stringify(r)
          if (seen.has(sig)) return false
          seen.add(sig)
          return true
        })
      }

      if (orderColRaw) {
        const oCol = orderColRaw.split('.').pop()
        const dir = orderDir && orderDir.toUpperCase() === 'DESC' ? -1 : 1
        outputRows.sort((a, b) => {
          if (a[oCol] === b[oCol]) return 0
          if (typeof a[oCol] === 'number' && typeof b[oCol] === 'number') {
            return (a[oCol] - b[oCol]) * dir
          }
          return String(a[oCol] ?? '').localeCompare(String(b[oCol] ?? '')) * dir
        })
      }

      if (limitRaw) {
        outputRows = outputRows.slice(0, Number(limitRaw))
      }

      lastResult = {
        columns: outputCols,
        rows: outputRows,
        message: `Mizere ${outputRows.length} yapezeka kuchoka ku "${baseName}".`
      }
    }

    return {
      ok: true,
      result: lastResult,
      logs,
      tables: dbState
    }
  } catch (err) {
    return {
      ok: false,
      error: err.message,
      logs,
      tables: dbState
    }
  }
}
