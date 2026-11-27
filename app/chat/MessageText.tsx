'use client'

// Renders assistant/user text with clickable links. Kuula links (360° virtual
// tours) become a button that opens the tour embedded instead of a raw URL.

const URL_RE = /(https?:\/\/[^\s<>()]+[^\s<>().,;:!?¿¡"'])/g

export function isTourUrl(url: string): boolean {
  try {
    return /(^|\.)kuula\.co$/.test(new URL(url).hostname)
  } catch {
    return false
  }
}

interface Props {
  text: string
  onOpenTour: (url: string) => void
}

export default function MessageText({ text, onOpenTour }: Props) {
  const parts = text.split(URL_RE)

  return (
    <>
      {parts.map((part, i) => {
        // split() with a capture group puts matches at odd indexes.
        if (i % 2 === 0) return part

        if (isTourUrl(part)) {
          return (
            <button
              key={i}
              type="button"
              onClick={() => onOpenTour(part)}
              className="my-1 inline-flex items-center gap-1.5 rounded-full bg-[#00a884] px-3 py-1 text-[13px] font-medium text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <span aria-hidden>⟳</span> Recorrido virtual 360°
            </button>
          )
        }

        return (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-[#027eb5] underline underline-offset-2"
          >
            {part}
          </a>
        )
      })}
    </>
  )
}
