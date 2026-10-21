// Cold-email sender for a leads CSV produced by `npm run scrape-emails`.
// Usage:
//   npm run send-cold-email -- <input.csv> [--dry-run]
// Example:
//   npm run send-cold-email -- scripts/output/leads-with-emails.csv --dry-run
//   npm run send-cold-email -- scripts/output/leads-with-emails.csv
//
// Idempotent: tracks sent addresses in scripts/output/sent.json.
// Re-running safely skips already-sent addresses.
//
// Required env vars (load via --env-file=.env):
//   SMTP_USER — full sender address, e.g. ventas@goflip.lat
//   SMTP_PASS — SMTP password or app password
// Optional:
//   SMTP_HOST     — defaults to smtp.gmail.com
//   SMTP_PORT     — defaults to 587 (STARTTLS)
//   SEND_DELAY_MS — delay between sends in ms, defaults to 45000

import nodemailer from 'nodemailer'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Lead {
  place_id: string
  name: string
  address: string
  phone_national: string
  phone_international: string
  website: string
  rating: string
  review_count: string
  maps_url: string
  status: string
  emails: string
}

type SentLog = Record<string, { sentAt: string; leadName: string }>

// ─── Constants ───────────────────────────────────────────────────────────────

const SENT_LOG_PATH = join(process.cwd(), 'scripts/output/sent.json')
const DEFAULT_SMTP_HOST = 'smtp.gmail.com'
const DEFAULT_SMTP_PORT = 587
const DEFAULT_DELAY_MS = 45_000

// ─── Arg parsing ─────────────────────────────────────────────────────────────

function parseArgs(argv: string[]): { input: string; dryRun: boolean } {
  const args = argv.slice(2)
  let input = ''
  let dryRun = false

  for (let i = 0; i < args.length; i++) {
    const a = args[i]
    if (a === '--dry-run') {
      dryRun = true
    } else if (a === '--help' || a === '-h') {
      printHelp()
      process.exit(0)
    } else if (!input) {
      input = a
    }
  }

  if (!input) {
    printHelp()
    process.exit(1)
  }

  return { input, dryRun }
}

function printHelp(): void {
  console.log(`
Usage: npm run send-cold-email -- <input.csv> [--dry-run]

Reads a CSV with an 'emails' column (produced by 'npm run scrape-emails'),
sends one personalised cold email per lead, and records sent addresses in
scripts/output/sent.json to avoid duplicates.

Options:
  --dry-run   Parse and log what would be sent, without actually sending.

Required env vars:
  SMTP_USER   Full sender address (e.g. ventas@goflip.lat)
  SMTP_PASS   SMTP password or app password

Optional env vars:
  SMTP_HOST     SMTP host (default: smtp.gmail.com)
  SMTP_PORT     SMTP port (default: 587 — STARTTLS)
  SEND_DELAY_MS Delay between sends in ms (default: 45000)
`)
}

// ─── Sent log ────────────────────────────────────────────────────────────────

function loadSentLog(path: string): SentLog {
  if (!existsSync(path)) return {}
  try {
    return JSON.parse(readFileSync(path, 'utf8')) as SentLog
  } catch {
    console.error(`[WARN] Could not parse ${path} — starting with empty log`)
    return {}
  }
}

function saveSentLog(path: string, log: SentLog): void {
  writeFileSync(path, JSON.stringify(log, null, 2), 'utf8')
}

// ─── CSV parsing ─────────────────────────────────────────────────────────────

function parseCsv(text: string): { headers: string[]; rows: string[][] } {
  const lines: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false
  let i = 0

  while (i < text.length) {
    const c = text[i]
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i += 2
          continue
        }
        inQuotes = false
        i++
        continue
      }
      field += c
      i++
      continue
    }
    if (c === '"') {
      inQuotes = true
      i++
      continue
    }
    if (c === ',') {
      row.push(field)
      field = ''
      i++
      continue
    }
    if (c === '\n' || c === '\r') {
      row.push(field)
      field = ''
      lines.push(row)
      row = []
      if (c === '\r' && text[i + 1] === '\n') i++
      i++
      continue
    }
    field += c
    i++
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field)
    lines.push(row)
  }

  const filtered = lines.filter((r) => r.some((f) => f.length > 0))
  if (filtered.length === 0) return { headers: [], rows: [] }
  return { headers: filtered[0], rows: filtered.slice(1) }
}

function rowsToLeads(headers: string[], rows: string[][]): Lead[] {
  const idx = (col: string) => headers.indexOf(col)
  return rows.map((r) => ({
    place_id: r[idx('place_id')] ?? '',
    name: r[idx('name')] ?? '',
    address: r[idx('address')] ?? '',
    phone_national: r[idx('phone_national')] ?? '',
    phone_international: r[idx('phone_international')] ?? '',
    website: r[idx('website')] ?? '',
    rating: r[idx('rating')] ?? '',
    review_count: r[idx('review_count')] ?? '',
    maps_url: r[idx('maps_url')] ?? '',
    status: r[idx('status')] ?? '',
    emails: r[idx('emails')] ?? '',
  }))
}

// ─── Email builder ───────────────────────────────────────────────────────────

function buildEmailBody(lead: Lead): { subject: string; text: string } {
  const businessName = lead.name.trim() || 'su empresa'
  const subject = `${businessName} — una consulta rápida`
  const text = [
    `Hola, soy Federico de Flip.`,
    `Desarrollamos un copiloto de IA que atiende consultas de clientes y apoya al equipo de ventas de inmobiliarias — disponible 24/7, sin necesidad de contratar más personal.`,
    `¿Tiene un momento para que le cuente cómo lo estamos implementando en otras inmobiliarias en Buenos Aires? Puede responder este mail con cualquier pregunta.`,
    `Saludos,\nFederico\nFlip\ncoflipweb@gmail.com`,
  ].join('\n\n')
  return { subject, text }
}

// ─── SMTP transport ──────────────────────────────────────────────────────────

function createTransport() {
  // SMTP_USER must be the full sender address, e.g. ventas@goflip.lat
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const host = process.env.SMTP_HOST ?? DEFAULT_SMTP_HOST
  const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : DEFAULT_SMTP_PORT

  if (!user || !pass) {
    console.error('Missing SMTP_USER or SMTP_PASS. Add them to .env at the repo root.')
    process.exit(1)
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: false, // STARTTLS
    auth: { user, pass },
  })
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  const { input, dryRun } = parseArgs(process.argv)
  const delayMs = process.env.SEND_DELAY_MS
    ? parseInt(process.env.SEND_DELAY_MS, 10)
    : DEFAULT_DELAY_MS

  if (!existsSync(input)) {
    console.error(`CSV not found: ${input}`)
    process.exit(1)
  }

  const text = readFileSync(input, 'utf8')
  const { headers, rows } = parseCsv(text)

  if (headers.length === 0) {
    console.error('Empty CSV')
    process.exit(1)
  }

  if (!headers.includes('emails')) {
    console.error('Input CSV is missing the "emails" column — run npm run scrape-emails first')
    process.exit(1)
  }

  const leads = rowsToLeads(headers, rows)
  const sentLog = loadSentLog(SENT_LOG_PATH)

  // SMTP_USER check is deferred to createTransport; in dry-run we skip it.
  const transport = dryRun ? null : createTransport()
  const senderAddress = process.env.SMTP_USER ?? ''

  let sent = 0
  let skipped = 0
  let failed = 0

  for (const lead of leads) {
    const candidates = lead.emails
      .split('; ')
      .map((e) => e.trim())
      .filter(Boolean)

    if (candidates.length === 0) {
      console.log(`[SKIP] ${lead.name} — no email address`)
      skipped++
      continue
    }

    // Pick the first address not already in sent.json
    const target = candidates.find((e) => !sentLog[e])

    if (!target) {
      console.log(`[SKIP] ${lead.name} — all addresses already sent`)
      skipped++
      continue
    }

    const { subject, text: body } = buildEmailBody(lead)

    if (dryRun) {
      console.log(`[DRY]  ${lead.name} → ${target}`)
      console.log(`       Subject: ${subject}`)
      sent++
      continue
    }

    try {
      await transport!.sendMail({
        from: senderAddress,
        to: target,
        subject,
        text: body,
      })

      sentLog[target] = { sentAt: new Date().toISOString(), leadName: lead.name }
      saveSentLog(SENT_LOG_PATH, sentLog)

      console.log(`[SENT] ${lead.name} → ${target}`)
      sent++

      // Delay after every send except the last
      const isLast = leads.indexOf(lead) === leads.length - 1
      if (!isLast) await sleep(delayMs)
    } catch (err) {
      console.error(`[FAIL] ${lead.name} → ${target}:`, (err as Error).message)
      failed++
      // Non-fatal: continue to next lead without writing to sent.json
    }
  }

  console.log(`\nDone — sent: ${sent}, skipped: ${skipped}, failed: ${failed}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
