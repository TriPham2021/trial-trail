import { LogoMark } from './LogoMark'

export function SiteFooter() {
  return (
    <footer className="bg-[#0b0b0b] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.14em] text-zinc-300">
          <LogoMark className="size-6" />
          <span>THE EREBUS FILES</span>
        </div>
        <div className="text-sm leading-6 text-zinc-500 sm:text-right">
          <p>Made for fun by a Warhammer fan.</p>
          <p className="mt-1 text-xs">Unofficial, non-commercial fan project. All referenced marks belong to their respective owners.</p>
        </div>
      </div>
    </footer>
  )
}
