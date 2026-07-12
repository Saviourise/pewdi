import { Plus } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import { faqs } from '../data/organization'

export default function FAQ() {
  return (
    <section className="bg-cream">
      <div className="container-x py-16 sm:py-20">
        <SectionHeading
          align="center"
          eyebrow="FAQ"
          title="Frequently asked questions"
          subtitle="Answers to the questions we hear most often. Can't find what you're looking for? Reach out to us any time."
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="faq rounded-2xl border border-black/5 bg-white p-6 shadow-soft"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-semibold text-forest-dark">
                {faq.question}
                <Plus
                  className="faq-icon h-5 w-5 shrink-0 text-gold transition-transform duration-200"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-slate">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
