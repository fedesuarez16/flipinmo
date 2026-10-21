import Image from 'next/image'
import Link from 'next/link'
import Header from './Header'
import { ArrowIcon, WAITLIST_URL } from './SectionCTA'

const stats = [
  { value: '90%', label: 'Tasa de respuesta automática' },
  { value: '24/7', label: 'Atención de leads continua' },
  { value: '2 sem.', label: 'Tiempo de implementación' },
]

const messages = [
  { from: 'lead', text: 'Hola! Vi el anuncio, ¿me pasan precio y disponibilidad?', anim: 'animate-hero-msg-1' },
  { from: 'flip', text: '¡Hola Sofía! Claro 🙌 ¿Qué estás buscando y para cuándo lo necesitás?', anim: 'animate-hero-msg-2' },
  { from: 'lead', text: 'Para este mes, con un presupuesto de hasta USD 25k.', anim: 'animate-hero-msg-3' },
  { from: 'flip', text: 'Tengo 3 opciones que encajan. ¿Te agendo una visita el jueves a las 18 h?', anim: 'animate-hero-msg-4' },
  { from: 'lead', text: 'Dale, perfecto 👌', anim: 'animate-hero-msg-5' },
]

function ChatMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-beige-200/10 blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white text-left shadow-2xl shadow-black/40">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-neutral-200 bg-neutral-50 px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-beige-100 text-sm font-semibold text-beige-600">
            S
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">Sofía M.</p>
            <p className="relative h-4 text-xs">
              <span className="animate-hero-online absolute inset-0 text-neutral-500">vía WhatsApp · en línea</span>
              <span className="animate-hero-typing absolute inset-0 text-emerald-600">Flip está escribiendo…</span>
            </p>
          </div>
          <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-white">
            Flip IA
          </span>
        </div>

        {/* Messages */}
        <div className="space-y-2.5 bg-cream px-4 py-5">
          {messages.map((m) => (
            <div key={m.text} className={`flex ${m.from === 'flip' ? 'justify-end' : 'justify-start'} ${m.anim}`}>
              <p
                className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug ${
                  m.from === 'flip'
                    ? 'rounded-br-sm bg-ink text-white'
                    : 'rounded-bl-sm border border-neutral-200 bg-white text-neutral-800'
                }`}
              >
                {m.text}
              </p>
            </div>
          ))}
        </div>

        {/* Lead status */}
        <div className="flex items-center justify-between border-t border-neutral-200 bg-white px-4 py-3 text-xs">
          <span className="text-neutral-500">Estado del lead</span>
          <span className="relative h-5 w-28">
            <span className="animate-hero-status-1 absolute inset-0 flex items-center justify-end gap-1.5 text-neutral-500">
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" /> Nuevo
            </span>
            <span className="animate-hero-status-2 absolute inset-0 flex items-center justify-end gap-1.5 font-medium text-beige-600">
              <span className="h-1.5 w-1.5 rounded-full bg-beige-400" /> Calificado
            </span>
            <span className="animate-hero-status-3 absolute inset-0 flex items-center justify-end gap-1.5 font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Visita agendada
            </span>
          </span>
        </div>
      </div>

      {/* Floating badges */}
      <div className="animate-hero-badge-1 absolute -left-4 top-24 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs shadow-lg sm:-left-10">
        <p className="font-serif italic text-beige-500">Tiempo de respuesta</p>
        <p className="font-semibold text-ink">8 segundos</p>
      </div>
      <div className="animate-hero-badge-2 absolute -bottom-5 -right-3 flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs shadow-lg sm:-right-8">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <span>
          <span className="block font-semibold text-ink">Visita agendada</span>
          <span className="text-neutral-500">Jueves · 18:00 h</span>
        </span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-beige-200 bg-ink">
      <Image
        src="/fondo.avif"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/65" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,205,184,0.18),transparent_60%)]" />

      <div className="relative z-10">
        <Header />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-12">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white/85 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span className="font-serif italic">Acceso anticipado abierto · cupos limitados</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Respondé cada lead en{' '}
              <span className="font-serif italic font-normal text-beige-200">
                segundos
              </span>
              . Cerrá más ventas.
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base text-white/75 sm:text-lg lg:mx-0">
              Flip es el agente de IA que atiende, califica y hace seguimiento
              de tus leads 24/7 por WhatsApp, Instagram y web — para que tu
              equipo solo hable con quien está listo para comprar.
            </p>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={WAITLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-beige-100 px-7 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-black/20 transition-colors hover:bg-white"
              >
                Sumate a la waitlist
                <span className="transition-transform group-hover:translate-x-0.5">
                  <ArrowIcon />
                </span>
              </a>
              <Link
                href="/chat"
                className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/10"
              >
                Probá la demo en vivo
              </Link>
            </div>

            <p className="mt-5 text-xs text-white/55">
              Sin compromiso · Cupos limitados por rubro · Implementación en 2 semanas
            </p>
          </div>

          {/* Animated mockup */}
          <ChatMockup />
        </div>

        <dl className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-8 border-t border-white/15 pt-12 text-center sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-serif text-sm italic text-beige-200">
                {stat.label}
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
