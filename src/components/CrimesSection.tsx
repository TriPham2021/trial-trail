import { crimes } from '../data/crimes'
import { CrimeIcon } from './CrimeIcon'

export function CrimesSection() {
  return (
    <section id="crimes" className="border-t border-white/10 bg-[#101010] py-24 sm:py-32" aria-labelledby="crimes-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">The indictment</p>
          <div>
            <h2 id="crimes-title" className="max-w-2xl text-3xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
              A record not of mistakes, but of method.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400">
              The charges are numerous. The pattern is not subtle. Here are five entries that explain the enduring animosity.
            </p>
          </div>
        </div>

        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {crimes.map((crime) => (
            <li key={crime.index} className="group">
              <article className="flex h-full min-h-64 flex-col rounded-sm border border-white/10 bg-[#161616] p-6 transition duration-200 hover:-translate-y-1 hover:border-white/25 hover:bg-[#1a1a1a] motion-reduce:transform-none sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-full border border-white/10 text-zinc-300 transition-colors group-hover:border-white/25 group-hover:text-white">
                    <CrimeIcon name={crime.icon} />
                  </span>
                  <span className="font-mono text-xs text-zinc-600">{crime.index}</span>
                </div>
                <div className="mt-auto pt-10">
                  <h3 className="text-xl font-medium tracking-[-0.03em] text-white">{crime.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{crime.summary}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
