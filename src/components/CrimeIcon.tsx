import type { CrimeIcon as CrimeIconName } from '../data/crimes'

type CrimeIconProps = {
  name: CrimeIconName
}

export function CrimeIcon({ name }: CrimeIconProps) {
  const shared = {
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.5,
  }

  return (
    <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" {...shared}>
      {name === 'crown' && <path d="m4 17 2-10 6 4 6-4 2 10H4Zm3 3h10" />}
      {name === 'blade' && <path d="m5 19 6-6m0 0 6-8 2 2-8 6m0 0-3-3m3 3 3 3" />}
      {name === 'serpent' && <path d="M7 19c6 0 10-3.5 10-8 0-2.5-1.5-4.5-4-4.5-2.1 0-3.5 1.5-3.5 3.3 0 1.6 1.1 2.7 2.5 2.7 1.2 0 2-.8 2-1.8M7 19c-1.7 0-3-1.1-3-2.6 0-1.3.9-2.3 2.1-2.3 1 0 1.7.7 1.7 1.6 0 .7-.5 1.2-1.2 1.2" />}
      {name === 'fire' && <path d="M13.5 3.5c.4 3.4-2.7 4.4-2.7 7.1 0 1.3.8 2.4 2.1 2.8-.1-2 1.7-3 2.4-4.5 1.6 1.5 2.7 3.6 2.7 5.8a6 6 0 0 1-12 0c0-3.7 2.3-6.8 5.5-8.1.5-1.1 1-2.1 2-3.1Z" />}
      {name === 'oath' && <path d="M12 3 5 6.5v5.2c0 4.4 3 7.9 7 9.3 4-1.4 7-4.9 7-9.3V6.5L12 3Zm-3.2 9 2.1 2.1 4.4-4.4" />}
      {name === 'mask' && <path d="M5 7.5c1.7-2 4.1-3 7-3s5.3 1 7 3v4.2c0 4.7-3 7.1-7 8.3-4-1.2-7-3.6-7-8.3V7.5Zm3.2 3.8h.1m7.4 0h.1M9 15c1.7 1 4.3 1 6 0" />}
    </svg>
  )
}
