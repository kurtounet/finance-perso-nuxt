// utils/normalize.ts
export function toSqlDate(d: string | Date): string | null {
  if (!d) return null
  if (d instanceof Date && !isNaN(d.getTime())) {
    // toISOString -> YYYY-MM-DDTHH...  => on garde la date
    return d.toISOString().slice(0, 10)
  }
  // Formats usuels : DD/MM/YYYY ou YYYY-MM-DD
  const ddmmyyyy = /^(\d{2})\/(\d{2})\/(\d{4})$/
  const yyyymmdd = /^(\d{4})-(\d{2})-(\d{2})$/
  if (ddmmyyyy.test(d)) {
    const [, dd, mm, yyyy] = d.match(ddmmyyyy)!
    return `${yyyy}-${mm}-${dd}`
  }
  if (yyyymmdd.test(d)) return d
  // Dernière tentative : Date()
  const dt = new Date(d)
  return isNaN(dt.getTime()) ? null : dt.toISOString().slice(0, 10)
}

export function toTinyIntBool(v: boolean | string | number | null | undefined): 0 | 1 | null {
  if (v === null || v === undefined) return null
  if (typeof v === 'boolean') return v ? 1 : 0
  if (typeof v === 'number') return v ? 1 : 0
  const s = String(v).toLowerCase()
  return s === 'true' || s === '1' || s === 'yes' ? 1 : 0
}

export function toNumberOrNull(v: any): number | null {
  if (v === null || v === undefined || v === '') return null
  const n = typeof v === 'string' ? Number(v.replace(',', '.')) : Number(v)
  return Number.isFinite(n) ? n : null
}

// petit helper générique
export function formatDateForInput(date: string | Date): string {
  const d = new Date(date)

  if (isNaN(d.getTime())) return ''

  // on corrige en utilisant la date locale
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}
export function parseDateFromInput(dateStr: string): Date | null {
  return dateStr ? new Date(`${dateStr}T00:00:00`) : null
}
