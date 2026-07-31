import { victims } from '../data/victims'

export function VictimsSection() {
  return (
    <section id="victims" className="bg-[#0b0b0b] py-24 sm:py-32" aria-labelledby="victims-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Collateral damage</p>
            <h2 id="victims-title" className="mt-5 max-w-md text-3xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
              The people left holding the knife.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-zinc-400 lg:pt-8">
            Erebus rarely forces a hand directly. He finds a fracture, calls it destiny, and lets someone else bear the consequence.
          </p>
        </div>

        <div className="mt-14 grid divide-y divide-white/10 border-y border-white/10 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {victims.map((victim) => (
            <article key={victim.name} className="group px-0 py-8 first:pt-8 lg:px-8 lg:py-2 lg:first:pl-0 lg:last:pr-0">
              <div className="flex items-center gap-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-full border border-white/15 bg-[#161616] font-mono text-xs tracking-wider text-zinc-300 transition-colors duration-200 group-hover:border-white/30 group-hover:text-white">
                  {victim.initials}
                </div>
                <div>
                  <h3 className="text-lg font-medium tracking-[-0.025em] text-white">{victim.name}</h3>
                  <p className="mt-0.5 text-xs text-zinc-500">{victim.title}</p>
                </div>
              </div>
              <p className="mt-8 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-zinc-500">{victim.relationship}</p>
              <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-400">{victim.summary}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm italic leading-6 text-zinc-500">
          This is a representative list, not an exhaustive roll call. The galaxy remains inconveniently large.
        </p>
      </div>
    </section>
  )
}
