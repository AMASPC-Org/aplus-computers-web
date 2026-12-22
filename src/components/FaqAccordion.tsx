import { BUSINESS } from '@/data/business';

export default function FaqAccordion() {
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BUSINESS.faqs.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <section id="faq" className="py-12 px-4 sm:px-6">
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <div className="max-w-3xl mx-auto">
        <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {BUSINESS.faqs.map(item => (
            <details key={item.question}
              className="bg-white rounded-xl border border-slate-200 px-5 py-4 shadow-xs">
              <summary className="cursor-pointer font-semibold text-slate-900 focus-visible:ring-2 focus-visible:ring-green-600">
                {item.question}
              </summary>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
