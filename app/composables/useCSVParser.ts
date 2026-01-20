// composables/useCSVParser.ts

export type Delimiter = ',' | ';' | '\t'

export interface IOptions {
  /** true = saute la 1ere ligne (headers) et utilise les noms de colonnes */
  header?: boolean
  /** delimiteur si auto detect echoue */
  fallbackDelimiter?: Delimiter
}

const detectDelimiter = (text: string, fallback: Delimiter): Delimiter => {
  const sample = text.split('\n').slice(0, 5)
  const candidates: Delimiter[] = [',', ';', '\t']
  let best: { d: Delimiter; variance: number } | null = null

  for (const d of candidates) {
    const counts = sample.map(l => splitCsvLine(l, d).length)
    if (counts.length === 0) continue
    const avg = counts.reduce((a, b) => a + b, 0) / counts.length
    const variance = counts.reduce((a, b) => a + Math.pow(b - avg, 2), 0)
    if (!best || variance < best.variance) best = { d, variance }
  }
  return best?.d ?? fallback
}

const splitCsvLine = (line: string, delimiter: Delimiter): string[] => {
  const result: string[] = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (char === delimiter && !inQuotes) {
      result.push(current)
      current = ''
    } else {
      current += char
    }
  }
  result.push(current)

  return result.map(cell => {
    const c = cell.trim()
    if (c.startsWith('"') && c.endsWith('"')) return c.slice(1, -1)
    return c
  })
}

const indexHeader = (headers: string[]) => {
  const idx: Record<string, number> = {}
  headers.forEach((h, i) => {
    const k = h.trim().toLowerCase().replace(/\s+/g, '')
    idx[k] = i
  })
  return idx
}

const toNumberOrUndefined = (raw: string): number | undefined => {
  const s = (raw ?? '').replace(/\s/g, '').replace(',', '.')
  if (!s) return undefined
  const n = parseFloat(s)
  return Number.isNaN(n) ? undefined : n
}

const toBooleanOrUndefined = (raw: string): boolean => {
  const s = (raw ?? '').trim().toLowerCase()
  if (!s) return false
  if (['1', 'true', 'vrai', 'yes', 'y', 'oui', 'checked', 'x'].includes(s)) return true
  if (['0', 'false', 'faux', 'no', 'n', 'non'].includes(s)) return false
  return false
}

export const parseCSV = (raw: string, options: IOptions): BankTransaction[] => {
  let text = raw.replace(/^\uFEFF/, '') // retire BOM
  text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n') // normalise fins de ligne

  const delimiter = detectDelimiter(text, options.fallbackDelimiter ?? ';')
  const lines = text
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 0)

  if (lines.length === 0) return []

  // indices des colonnes d'apres le header si present
  let idx: Record<string, number> | null = null

  if (options.header) {
    const headerCells = splitCsvLine(lines[0] || '', delimiter)
    idx = indexHeader(headerCells)
  }

  const startIndex = options.header ? 1 : 0
  const out: BankTransaction[] = []

  for (let i = startIndex; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i] || '', delimiter)

    // utilitaire pour lire une colonne par nom (fallback par position)
    const getCol = (name: string, posFallback: number, def = ''): string => {
      if (idx && idx[name] != null && idx[name] < cols.length) {
        return (cols[idx[name]] ?? '').trim()
      }
      return (cols[posFallback] ?? def).trim()
    }

    // mapping par nom; fallback position supposant l'ordre classique
    const accountingDate = toSqlDate(getCol('accountingdate', 0))
    const simplifiedLabel = getCol('simplifiedlabel', 1)
    const operationLabel = getCol('operationlabel', 2)
    const reference = getCol('reference', 3) || undefined
    const additionalInfo = getCol('additionalinfo', 4) || undefined
    const operationType = getCol('operationtype', 5)
    const category = getCol('category', 6)
    const subCategory = getCol('subcategory', 7) || undefined
    const debitStr = getCol('debit', 8)
    const creditStr = getCol('credit', 9)
    const operationDate = toSqlDate(getCol('operationdate', 10))
    const valueDate = toSqlDate(getCol('valuedate', 11))
    const pointingStr = getCol('operationpointing', 12)

    const debitNum = toNumberOrUndefined(debitStr)
    const creditNum = toNumberOrUndefined(creditStr)
    const operationPointing = toBooleanOrUndefined(pointingStr)

    // lignes totalement vides -> skip
    const everyEmpty =
      !accountingDate &&
      !simplifiedLabel &&
      !operationLabel &&
      !reference &&
      !additionalInfo &&
      !operationType &&
      !category &&
      !subCategory &&
      debitNum == null &&
      creditNum == null &&
      !operationDate &&
      !valueDate &&
      operationPointing == null
    if (everyEmpty) continue

    out.push({
      accountingDate,
      simplifiedLabel,
      operationLabel,
      reference,
      additionalInfo,
      operationType,
      category,
      subCategory,
      debit: debitNum ?? undefined,
      credit: creditNum ?? undefined,
      operationDate,
      valueDate,
      operationPointing,
    })
  }

  return out
}
