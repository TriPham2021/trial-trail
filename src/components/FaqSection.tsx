import { faqItems } from '../data/faq'

export function FaqSection() {
  return (
    <section id="faq" className="border-y border-white/10 bg-[#101010] py-24 sm:py-32" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16 lg:px-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Debrief</p>
          <h2 id="faq-title" className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
            Frequently argued questions.
          </h2>
        </div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqItems.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium text-zinc-100 marker:content-none">
                {item.question}
                <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full border border-white/15 text-zinc-400 transition-transform duration-200 group-open:rotate-45 group-open:text-white">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-1 pt-4 text-sm leading-6 text-zinc-400">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
