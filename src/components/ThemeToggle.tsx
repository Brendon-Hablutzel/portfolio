import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import type { ThemePreference } from '../hooks/useTheme'

const CHOICES: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: 'light theme' },
  { value: 'dark', label: 'dark theme' },
  { value: 'system', label: 'match system theme' },
]

export default function ThemeToggle() {
  const [preference, choosePreference] = useTheme()

  // only used on small screens, where the choices are tucked behind a single button
  const [open, setOpen] = useState(false)
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    function closeOnOutsideClick(event: MouseEvent) {
      if (!container.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('click', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener('click', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <div className="flex flex-col items-start gap-2" ref={container}>
      <div
        aria-label="theme"
        className={`${open ? 'flex' : 'hidden'} flex-col gap-0.5 rounded-lg border border-gray-200 bg-white p-0.5 max-lg:shadow-lg lg:flex`}
        role="group"
      >
        {CHOICES.map((choice) => (
          <button
            aria-label={choice.label}
            aria-pressed={preference === choice.value}
            className={`flex h-9 w-9 items-center justify-center rounded-md transition-colors duration-base hover:cursor-pointer lg:h-6 lg:w-7 ${preference === choice.value ? 'bg-gray-100 text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
            key={choice.value}
            onClick={() => {
              choosePreference(choice.value)
              setOpen(false)
            }}
            title={choice.label}
            type="button"
          >
            <ThemeIcon value={choice.value} />
          </button>
        ))}
      </div>

      <button
        aria-expanded={open}
        aria-label="change theme"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-lg hover:cursor-pointer lg:hidden"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        <ThemeIcon value={preference} />
      </button>
    </div>
  )
}

function ThemeIcon({ value }: { value: ThemePreference }) {
  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      {value === 'light' && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </>
      )}
      {value === 'dark' && <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />}
      {value === 'system' && (
        <>
          <rect height="14" rx="2" width="20" x="2" y="3" />
          <path d="M8 21h8M12 17v4" />
        </>
      )}
    </svg>
  )
}
