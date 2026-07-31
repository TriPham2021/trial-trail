const metrics = [
  ['One', 'Galaxy split'],
  ['Countless', 'Broken oaths'],
  ['Zero', 'Apologies'],
]

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem]" aria-hidden="true" />

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-between px-5 pb-8 pt-16 sm:px-8 sm:pt-24 lg:px-12 lg:pt-28">
        <div className="max-w-4xl">
          <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
            <span className="h-px w-8 bg-zinc-500" />
            A completely impartial dossier
          </p>
          <h1 id="hero-title" className="max-w-4xl text-5xl font-semibold tracking-[-0.055em] text-white sm:text-7xl lg:text-[6.5rem] lg:leading-[0.94]">
            Reasons to hate
            <span className="block text-zinc-500">Erebus.</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
            An editorial accounting of the Word Bearer who made betrayal an art form—and the rest of the galaxy pay the admission.
          </p>
          <a
            className="mt-10 inline-flex items-center gap-4 rounded-sm bg-white px-5 py-3.5 text-sm font-semibold text-zinc-950 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-zinc-200 focus-visible:-translate-y-0.5 motion-reduce:transform-none"
            href="#crimes"
          >
            Begin the indictment
            <span aria-hidden="true" className="text-lg leading-none">↓</span>
          </a>
        </div>

        <div className="mt-20 grid max-w-2xl grid-cols-3 border-y border-white/10 sm:mt-28">
          {metrics.map(([value, label]) => (
            <div key={label} className="border-r border-white/10 px-3 py-5 first:pl-0 last:border-r-0 sm:px-6 sm:first:pl-0">
              <p className="text-xl font-medium tracking-[-0.04em] text-white sm:text-2xl">{value}</p>
              <p className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-zinc-500 sm:text-xs">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
