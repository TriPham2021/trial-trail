import { timelineEvents } from '../data/timeline'

export function TimelineSection() {
  return (
    <section id="timeline" className="border-y border-white/10 bg-[#161616] py-24 sm:py-32" aria-labelledby="timeline-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Sequence of events</p>
          <h2 id="timeline-title" className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
            A trail of consequences.
          </h2>
          <p className="mt-5 text-base leading-7 text-zinc-400">
            Not every disaster began with Erebus. A remarkable number, however, became worse once he arrived with an idea.
          </p>
        </div>

        <ol className="relative mt-16 border-l border-white/15 pl-7 sm:pl-12">
          {timelineEvents.map((event, index) => (
            <li key={event.title} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[2.05rem] top-1.5 grid size-4 place-items-center rounded-full border border-zinc-500 bg-[#161616] sm:-left-[3.3rem]" aria-hidden="true">
                <span className="size-1.5 rounded-full bg-zinc-300" />
              </span>
              <article className="grid gap-4 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-8">
                <p className="pt-1 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  <span className="mr-3 font-mono text-zinc-600">0{index + 1}</span>
                  {event.era}
                </p>
                <div className="rounded-sm border border-white/10 bg-[#111111] p-6 sm:p-7">
                  <h3 className="text-xl font-medium tracking-[-0.03em] text-white">{event.title}</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">{event.summary}</p>
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-zinc-500">Affected</p>
                    <p className="mt-1.5 text-sm text-zinc-300">{event.affected}</p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
