import Link from 'next/link'

export const WAITLIST_URL = 'https://tally.so/r/oblMg1'

type Props = {
  align?: 'left' | 'center'
  className?: string
}

export function ArrowIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

export default function SectionCTA({ align = 'left', className = '' }: Props) {
  const alignment = align === 'center' ? 'items-center sm:justify-center' : 'items-start'

  return (
    <div className={`flex flex-col gap-4 sm:flex-row sm:items-center ${alignment} ${className}`}>
      <a
        href={WAITLIST_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
      >
        Sumate a la waitlist
        <span className="transition-transform group-hover:translate-x-0.5">
          <ArrowIcon />
        </span>
      </a>
      <Link
        href="/chat"
        className="text-sm font-medium text-ink underline decoration-beige-300 underline-offset-4 transition-colors hover:decoration-ink"
      >
        Probá la demo en vivo
      </Link>
    </div>
  )
}
