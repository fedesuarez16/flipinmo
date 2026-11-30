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
    tagline: 'Ordená tus leads y tu cartera',
    audience:
      'Para la inmobiliaria que hoy maneja sus consultas en WhatsApp y planillas, y busca propiedades portal por portal.',
    groups: [
      {
        title: 'Leads',
        items: [
          'Tablero Kanban de leads: frío, tibio, caliente, llamada y visita. Columnas propias, con color y orden a tu gusto.',
          'Vista de tabla para ver y filtrar todos los leads de un vistazo.',
          'Bandeja de WhatsApp integrada, con búsqueda por nombre o teléfono.',
          'Ficha de cada lead: contacto, propiedad de interés, estado y actividad.',
        ],
      },
      {
        title: 'Propiedades',
        items: [
          'Búsqueda en Zonaprop, Argenprop, MercadoLibre, InmoBúsqueda y RE/MAX a la vez, con un solo pedido.',
          'Inventario unificado: un aviso es una sola tarjeta, aunque se repita en varios portales o cambie de precio. Tus propiedades propias, en el mismo lugar.',
          'Galería de fotos, mapa con la ubicación y filtros por zona, portal, operación y tipo.',
          'Agrupación de campañas: junta las consultas por la misma propiedad, aunque la dirección esté escrita distinto.',
          'Acceso seguro con contraseña para todo el equipo.',
        ],
      },
    ],
  },
  {
    name: 'Profesional',
    price: 220,
    tagline: 'Automatizá el seguimiento y la búsqueda',
    audience: 'Para el equipo que pierde consultas por no llegar a responder a tiempo.',
    includes: 'Todo lo del Esencial, y además:',
    featured: true,
    groups: [
      {
        title: 'Atención automática',
        items: [
          'Agente de IA en WhatsApp: responde las 24 horas, califica al lead y lo mueve solo en el Kanban.',
          'Seguimientos automáticos en varios toques, según qué tan caliente está el lead.',
          'Automatizaciones de mensajes con plantillas a medida.',
          'Sugerencia de respuesta con IA dentro de cada chat.',
          'Re-análisis del lead con IA: relee la conversación y actualiza los datos del contacto.',
          'Pausá o reactivá el bot en un chat puntual cuando un asesor toma la conversación.',
          'Campañas activas: seguimiento de cada pauta y de los leads que entran por ella.',
        ],
      },
      {
        title: 'Búsqueda y presentación',
        items: [
          'Copiloto IA: "buscame casas en City Bell hasta 150 mil dólares". Lanza la búsqueda, te avisa cómo va y te resume los resultados.',
          'Zonas dibujadas en el mapa y guardadas para reusar, incluidos barrios cerrados.',
          'Indicadores en cada tarjeta: nueva, mucho tiempo publicada, baja o suba de precio y marcas del equipo.',
          'Fichas profesionales con tu marca y sin datos del portal de origen, ordenadas en carpetas con estado "faltan enviar".',
          'Selecciones compartibles por link, con mapa y filtros. Te enterás cuándo el cliente la abrió y cuántas veces volvió.',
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
          'Google Calendar por asesor: el bot agenda visitas y llamadas solo, con disponibilidad real, duración, márgenes entre citas y horarios por día.',
          'Tipos de evento configurables (visita, llamada, tasación…), cada uno con su responsable.',
        ],
      },
      {
        title: 'Matching con todo el mercado',
        items: [
          'Rueda de búsquedas: cargás lo que buscan tus clientes (también por CSV) y el sistema encuentra propiedades compatibles con puntaje, de tu cartera y de los portales. Muestra los "casi matches" y avisa cuando aparece algo nuevo.',
          'Sumá como fuente la web de cualquier inmobiliaria tradicional.',
          'Bot de limpieza programable (cada 7 días, 30 o cuando elijas): borra avisos vendidos o dados de baja y deja registro. Si un portal no responde, no borra nada.',
        ],
      },
      {
        title: 'Inteligencia del equipo',
        items: [
          'Asistente interno con IA que conoce tu cartera, tus leads y tu información.',
          'Base de conocimiento propia: documentos y políticas que usan el bot y el asistente para responder.',
        ],
      },
      {
        title: 'Métricas y control',
        items: [
          'Panel de métricas con contraseña aparte: conversión de leads, actividad, búsquedas, tamaño del inventario y actividad por zona, también por carpeta.',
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
      </section>
    </main>
  )
}
