import 'server-only'

import type Anthropic from '@anthropic-ai/sdk'
import { getAnthropic, MODEL } from '@/lib/anthropic'
import { getLeadProfile, mergeLeadProfile, type LeadProfile } from '@/lib/chat/profile'
import { TOOL_DEFINITIONS } from '@/lib/chat/tools'

// The conversational model often forgets to call update_lead_profile, which
// leaves the CRM card empty. This pass runs after a turn in which it did not
// call it, and FORCES the tool (tool_choice) over a plain-text transcript, so
// the card is filled deterministically.

const PROFILE_TOOL = TOOL_DEFINITIONS.find((t) => t.name === 'update_lead_profile')!

const EXTRACT_SYSTEM = `\
Sos un extractor de datos de un CRM inmobiliario. Leés una conversación entre un cliente y un asesor y registrás con update_lead_profile SOLO lo que el CLIENTE confirmó (no lo que el asesor ofreció o supuso).

Reglas:
- Mandá únicamente campos nuevos o que cambiaron respecto del perfil actual. Si no hay nada nuevo, llamá la herramienta con un objeto vacío.
- NUNCA completes un campo que el cliente no dijo explícitamente. Sin placeholders: si no sabés el nombre, no mandes name. No deduzcas datos de las propiedades que ofreció el asesor.
- budget: "tengo 160 mil" o "hasta 160 mil" es solo max; min solo si el cliente da un piso.
- bedrooms_min: solo si el cliente pide dormitorios (3 ambientes = 2 dormitorios).
- intent: "buy" (comprar), "rent" (alquilar), "invest" (invertir).
- property_types: "apartment" (depto), "house" (casa), "ph", "loft", "office".
- locations: barrios o localidades que menciona el cliente.
- budget: montos en número (150 mil → 150000), con su moneda.
- urgency: "now" (ya / este mes), "3_months" (próximos meses), "exploring" (está mirando).
- temperature: "frio" (curiosea, sin datos), "tibio" (zona y rango claros, falta pago/plazo/contacto), "caliente" (presupuesto y pago claros, plazo próximo, dejó contacto o quiere visitar). Asignala siempre que haya al menos operación o zona.
- notes: forma de pago, para quién es, quién decide, mascotas, garantía, etc., en una línea.`

function blocksToText(content: Anthropic.MessageParam['content']): string {
  if (typeof content === 'string') return content
  return content
    .map((b) => (b.type === 'text' ? b.text : ''))
    .filter(Boolean)
    .join('\n')
}

function transcript(history: Anthropic.MessageParam[]): string {
  return history
    .map((m) => {
      const text = blocksToText(m.content).trim()
      if (!text) return ''
      return `${m.role === 'user' ? 'Cliente' : 'Asesor'}: ${text}`
    })
    .filter(Boolean)
    .join('\n')
}

const PLACEHOLDER = /^\s*<?\s*(unknown|desconocido|n\/?a|null|none|-)\s*>?\s*$/i

// Models sometimes fill required-looking fields with "<UNKNOWN>"-style values.
// Drop them instead of writing junk to the card (null would erase real data).
function dropPlaceholders(patch: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(patch)) {
    // null means "clear" in mergeLeadProfile — the extractor only adds, never clears.
    if (v === null || v === undefined) continue
    if (typeof v === 'string' && (PLACEHOLDER.test(v) || !v.trim())) continue
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      const inner = dropPlaceholders(v as Record<string, unknown>)
      if (Object.keys(inner).length > 0) out[k] = inner
      continue
    }
    out[k] = v
  }
  return out
}

/**
 * Extracts profile data from the conversation and merges it.
 * Returns the merged profile when it changed, otherwise null.
 * Never throws — the card is best-effort and must not break the chat turn.
 */
export async function extractLeadProfile(
  sessionId: string,
  history: Anthropic.MessageParam[],
): Promise<LeadProfile | null> {
  try {
    const text = transcript(history)
    if (!text) return null

    const current = await getLeadProfile(sessionId)

    const res = await getAnthropic().messages.create({
      model: MODEL,
      max_tokens: 512,
      system: EXTRACT_SYSTEM,
      tools: [PROFILE_TOOL],
      tool_choice: { type: 'tool', name: PROFILE_TOOL.name },
      messages: [
        {
          role: 'user',
          content: `Perfil actual:\n${JSON.stringify(current)}\n\nConversación:\n${text}`,
        },
      ],
    })

    const call = res.content.find(
      (b): b is Anthropic.ToolUseBlock => b.type === 'tool_use',
    )
    const patch = dropPlaceholders((call?.input ?? {}) as Record<string, unknown>)
    if (Object.keys(patch).length === 0) return null

    const { profile, changed } = await mergeLeadProfile(sessionId, patch)
    return changed ? profile : null
  } catch (err) {
    console.error('[profile-extract] failed:', err)
    return null
  }
}
