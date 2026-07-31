import { LogoMark } from './LogoMark'

const navigationItems = [
  { label: 'Home', href: '#home' },
  { label: 'Crimes', href: '#crimes' },
  { label: 'Victims', href: '#victims' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Quotes', href: '#quotes' },
  { label: 'FAQ', href: '#faq' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b0b0b]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          className="group flex items-center gap-2.5 rounded-sm text-sm font-semibold tracking-[0.16em] text-white"
          href="#home"
        >
          <LogoMark className="size-7 text-zinc-300 transition-transform duration-200 motion-safe:group-hover:rotate-6" />
          <span>THE EREBUS FILES</span>
        </a>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  className="rounded-sm text-xs font-medium uppercase tracking-[0.14em] text-zinc-400 transition-colors duration-150 hover:text-white focus-visible:text-white"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="rounded-sm border border-white/15 px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-zinc-100 transition-colors hover:border-white/35 hover:bg-white hover:text-zinc-950"
          href="#crimes"
        >
          Case file 001
        </a>
      </div>
    </header>
  )
}
