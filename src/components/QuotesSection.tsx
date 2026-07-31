import { quotes } from '../data/quotes'

export function QuotesSection() {
  return (
    <section id="quotes" className="bg-[#0b0b0b] py-24 sm:py-32" aria-labelledby="quotes-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">In summary</p>
            <h2 id="quotes-title" className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
              The case against him, distilled.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-zinc-500">Short original paraphrases and editorial summaries. No extended text from Black Library works is reproduced here.</p>
        </div>

        <div className="mt-14 grid gap-3 lg:grid-cols-3">
          {quotes.map((quote) => (
            <figure key={quote.paraphrase} className="flex min-h-72 flex-col rounded-sm border border-white/10 bg-[#161616] p-6 sm:p-7">
              <span aria-hidden="true" className="font-serif text-5xl leading-none text-zinc-600">&ldquo;</span>
              <blockquote className="mt-5 text-xl leading-8 tracking-[-0.025em] text-zinc-100">{quote.paraphrase}</blockquote>
              <figcaption className="mt-auto border-t border-white/10 pt-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-zinc-500">{quote.source}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{quote.context}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
