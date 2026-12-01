import type { Metadata } from 'next'
import Image from 'next/image'
import { WAITLIST_URL, ArrowIcon } from '@/components/SectionCTA'

// Unlisted page: not linked from the home and kept out of search engines.
export const metadata: Metadata = {
  title: 'Flip para inmobiliarias — Planes',
  description:
    'CRM con IA para inmobiliarias: leads, WhatsApp, búsqueda multiportal y matching con todo el mercado.',
  robots: { index: false, follow: false },
}

type Group = { title: string; items: string[] }

type Plan = {
  name: string
  tagline: string
  audience: string
  includes?: string
  price: number
  featured?: boolean
  groups: Group[]
}

const plans: Plan[] = [
  {
    name: 'Esencial',
    price: 120,
    tagline: 'Tu CRM con un agente que responde solo',
    audience: 'Para la inmobiliaria que hoy maneja sus consultas en WhatsApp y planillas.',
    groups: [
      {
        title: 'Agente de IA',
        items: [
          'Agente de IA en WhatsApp: responde las 24 horas, califica al lead y lo mueve solo en el Kanban.',
        ],
      },
      {
        title: 'CRM de leads',
        items: [
          'Tablero Kanban: frío, tibio, caliente, llamada y visita.',
          'Columnas propias, con color y orden a tu gusto arrastrando.',
          'Vista de tabla para ver y filtrar todos los leads de un vistazo.',
          'Bandeja de WhatsApp integrada, con búsqueda por nombre o teléfono.',
          'Ficha de cada lead: contacto, propiedad de interés, estado y actividad.',
        ],
      },
      {
        title: 'Propiedades y equipo',
        items: [
          'Catálogo de propiedades: alta, edición y ficha de cada una.',
          'Agrupación de campañas: junta las consultas por la misma propiedad, aunque la dirección esté escrita distinto.',
          'Acceso seguro con contraseña para todo el equipo.',
        ],
      },
    ],
  },
  {
    name: 'Profesional',
    price: 220,
    tagline: 'Seguimiento automático y todo el mercado',
    audience: 'Para el equipo que quiere seguir cada lead y encontrarle propiedad sin salir de Flip.',
    includes: 'Todo lo del Esencial, y además:',
    featured: true,
    groups: [
      {
        title: 'Seguimiento con IA',
        items: [
          'Seguimientos automáticos en varios toques, según qué tan caliente está el lead.',
          'Automatizaciones de mensajes con plantillas a medida.',
          'Sugerencia de respuesta con IA dentro de cada chat.',
          'Re-análisis del lead: la IA relee la conversación y actualiza los datos del contacto.',
          'Pausá o reactivá el bot en un chat puntual cuando un asesor toma la conversación.',
          'Campañas activas: seguimiento de cada pauta y de los leads que entran por ella.',
        ],
      },
      {
        title: 'Búsqueda multiportal',
        items: [
          'Zonaprop, Argenprop, MercadoLibre, InmoBúsqueda y RE/MAX a la vez, con un solo pedido.',
          'Copiloto IA: "buscame casas en City Bell hasta 150 mil dólares". Lanza la búsqueda y te resume los resultados.',
          'Zonas dibujadas en el mapa y guardadas para reusar, incluidos barrios cerrados.',
          'Inventario unificado: un aviso es una sola tarjeta, aunque esté en varios portales o cambie de precio.',
          'Galería de fotos, mapa y filtros por zona, portal, operación y tipo.',
          'Indicadores en cada tarjeta: nueva, mucho tiempo publicada, baja o suba de precio y marcas del equipo.',
        ],
      },
      {
        title: 'Presentación al cliente',
        items: [
          'Fichas profesionales con tu marca y sin datos del portal de origen.',
          'Fichas ordenadas en carpetas, con el estado "faltan enviar".',
          'Selecciones de varias propiedades compartibles por link, con mapa y filtros.',
          'Te enterás cuándo el cliente abrió la selección y cuántas veces volvió.',
        ],
      },
    ],
  },
  {
    name: 'Premium',
    price: 280,
    tagline: 'Tu inmobiliaria en piloto automático',
    audience: 'Para la inmobiliaria que quiere que la operación funcione sola, de punta a punta.',
    includes: 'Todo lo del Profesional, y además:',
    groups: [
      {
        title: 'Agenda',
        items: [
          'Google Calendar por asesor: el bot agenda visitas y llamadas solo, con disponibilidad real.',
          'Duración, márgenes entre citas y horarios por día configurables.',
          'Tipos de evento (visita, llamada, tasación…), cada uno con su responsable.',
        ],
      },
      {
        title: 'Matching con todo el mercado',
        items: [
          'Rueda de búsquedas: cargás lo que buscan tus clientes (también por CSV) y el sistema les encuentra propiedades con puntaje.',
          'Muestra los "casi matches" y avisa cuando aparecen propiedades nuevas.',
          'Sumá como fuente la web de cualquier inmobiliaria tradicional.',
          'Bot de limpieza programable: borra avisos vendidos o dados de baja y deja registro. Si un portal no responde, no borra nada.',
        ],
      },
      {
        title: 'Inteligencia del equipo',
        items: [
          'Asistente interno con IA que conoce tu cartera, tus leads y tu información.',
          'Base de conocimiento propia: documentos y políticas que usan el bot y el asistente.',
          'Búsqueda semántica: encontrá propiedades por descripción, no solo por filtros.',
        ],
      },
      {
        title: 'Métricas y control',
        items: [
          'Panel de métricas con contraseña aparte: conversión, actividad, búsquedas, inventario y actividad por zona.',
          'Historial de búsquedas guardado en carpetas.',
          'Control del gasto de IA y del sistema, por servicio y mes a mes.',
        ],
      },
    ],
  },
]

function Check({ className = '' }: { className?: string }) {
  return (
    <svg className={`mt-0.5 h-4 w-4 flex-shrink-0 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}

function PlanCard({ plan }: { plan: Plan }) {
  const dark = plan.featured
  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-8 sm:p-10 ${
        dark ? 'border-ink bg-ink text-white shadow-xl shadow-neutral-900/10' : 'border-beige-200 bg-white text-ink'
      }`}
    >
      {dark && (
        <span className="absolute -top-3 left-8 rounded-full bg-beige-300 px-3 py-1 text-xs font-medium text-ink">
          Más elegido
        </span>
      )}
      <p className={`font-serif text-base italic ${dark ? 'text-beige-300' : 'text-beige-500'}`}>— {plan.name}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">{plan.tagline}</h2>
      <p className={`mt-3 text-sm leading-relaxed ${dark ? 'text-neutral-300' : 'text-neutral-600'}`}>{plan.audience}</p>

      <p className="mt-6 flex items-baseline gap-1">
        <span className="text-4xl font-semibold tracking-tight">US${plan.price}</span>
        <span className={`text-sm ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>/ mes</span>
      </p>

      <a
        href={WAITLIST_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`group mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors ${
          dark ? 'bg-white text-ink hover:bg-beige-100' : 'bg-ink text-white hover:bg-neutral-800'
        }`}
      >
        Quiero el plan {plan.name}
        <span className="transition-transform group-hover:translate-x-0.5">
          <ArrowIcon />
        </span>
      </a>

      {plan.includes && (
        <p className={`mt-8 text-sm font-medium ${dark ? 'text-beige-200' : 'text-ink'}`}>{plan.includes}</p>
      )}

      <div className={plan.includes ? 'mt-4 space-y-6' : 'mt-8 space-y-6'}>
        {plan.groups.map((group) => (
          <div key={group.title}>
            <p className={`text-xs font-medium uppercase tracking-wider ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
              {group.title}
            </p>
            <ul className="mt-3 space-y-3">
              {group.items.map((item) => (
                <li key={item} className={`flex items-start gap-2 text-sm leading-relaxed ${dark ? 'text-neutral-200' : 'text-neutral-700'}`}>
                  <Check className={dark ? 'text-beige-300' : 'text-beige-500'} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

// `from` = index of the first plan that includes the feature (0 Esencial, 1 Profesional, 2 Premium).
const comparison: { title: string; rows: { label: string; from: number }[] }[] = [
  {
    title: 'Agente de IA y CRM',
    rows: [
      { label: 'Agente de IA en WhatsApp 24/7 que califica y mueve leads', from: 0 },
      { label: 'Kanban de leads con columnas propias', from: 0 },
      { label: 'Vista de tabla con filtros', from: 0 },
      { label: 'Bandeja de WhatsApp integrada', from: 0 },
      { label: 'Ficha de cada lead', from: 0 },
      { label: 'Catálogo de propiedades', from: 0 },
      { label: 'Agrupación de campañas por propiedad', from: 0 },
      { label: 'Acceso con contraseña para el equipo', from: 0 },
    ],
  },
  {
    title: 'Seguimiento con IA',
    rows: [
      { label: 'Seguimientos automáticos en varios toques', from: 1 },
      { label: 'Automatizaciones con plantillas a medida', from: 1 },
      { label: 'Sugerencia de respuesta en cada chat', from: 1 },
      { label: 'Re-análisis del lead con IA', from: 1 },
      { label: 'Pausar o reactivar el bot por contacto', from: 1 },
      { label: 'Campañas activas por pauta publicitaria', from: 1 },
    ],
  },
  {
    title: 'Búsqueda y presentación',
    rows: [
      { label: 'Búsqueda en 5 portales a la vez', from: 1 },
      { label: 'Copiloto IA en lenguaje natural', from: 1 },
      { label: 'Zonas dibujadas en el mapa y barrios cerrados', from: 1 },
      { label: 'Inventario unificado sin duplicados', from: 1 },
      { label: 'Indicadores de precio y antigüedad del aviso', from: 1 },
      { label: 'Fichas con tu marca, en carpetas', from: 1 },
      { label: 'Selecciones por link con aviso de apertura', from: 1 },
    ],
  },
  {
    title: 'Piloto automático',
    rows: [
      { label: 'Agenda con Google Calendar por asesor', from: 2 },
      { label: 'Tipos de evento con responsable', from: 2 },
      { label: 'Rueda de búsquedas (matching) con todo el mercado', from: 2 },
      { label: 'Webs de inmobiliarias como fuente', from: 2 },
      { label: 'Bot de limpieza de avisos', from: 2 },
      { label: 'Asistente interno y base de conocimiento', from: 2 },
      { label: 'Búsqueda semántica', from: 2 },
      { label: 'Panel de métricas e historial de búsquedas', from: 2 },
      { label: 'Control del gasto de IA', from: 2 },
    ],
  },
]

function ComparisonTable() {
  return (
    <div className="mt-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-serif text-base italic text-beige-500">— Comparativa</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Plan por plan,{' '}
          <span className="font-serif font-normal italic text-beige-500">cara a cara</span>.
        </h2>
      </div>

      <div className="mt-12 overflow-x-auto rounded-2xl border border-beige-200 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-beige-200">
              <th className="px-6 py-5 font-medium text-neutral-500">Funcionalidad</th>
              {plans.map((plan) => (
                <th
                  key={plan.name}
                  className={`w-36 px-4 py-5 text-center ${plan.featured ? 'bg-ink text-white' : 'text-ink'}`}
                >
                  <span className="block font-semibold">{plan.name}</span>
                  <span className={`block text-xs font-normal ${plan.featured ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    US${plan.price} / mes
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          {comparison.map((group) => (
            <tbody key={group.title}>
              <tr className="bg-cream">
                <th colSpan={plans.length + 1} className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-neutral-500">
                  {group.title}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-t border-beige-100">
                  <td className="px-6 py-3 text-neutral-700">{row.label}</td>
                  {plans.map((plan, i) => (
                    <td key={plan.name} className={`px-4 py-3 ${plan.featured ? 'bg-neutral-50' : ''}`}>
                      {i >= row.from ? (
                        <span className="flex justify-center">
                          <Check className="mt-0 text-beige-500" />
                          <span className="sr-only">Incluido</span>
                        </span>
                      ) : (
                        <span className="block text-center text-neutral-300" aria-label="No incluido">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  )
}

export default function InmobiliariasPlanesPage() {
  return (
    <main className="min-h-screen bg-cream">
      <header className="mx-auto flex max-w-7xl items-center px-4 py-2 sm:px-6 lg:px-8">
        <Image src="/logo.png" alt="Flip" width={240} height={240} className="h-24 w-auto" priority />
      </header>

      <section className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-serif text-base italic text-beige-500">— Planes para inmobiliarias</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
            Todo el mercado en una pantalla.{' '}
            <span className="font-serif font-normal italic text-beige-500">Del portal</span> al cliente, en minutos.
          </h1>
          <p className="mt-4 text-base text-neutral-600 sm:text-lg">
            Tus leads, tu WhatsApp y todos los portales en un mismo lugar, con una IA que responde, busca y agenda por vos.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>

        <ComparisonTable />
      </section>
    </main>
  )
}
