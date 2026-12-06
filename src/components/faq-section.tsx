import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { HelpCircle, ArrowRight } from "lucide-react";
import { faqItems } from "@/data/faq";

export function FaqSection() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="py-12 sm:py-24 bg-background relative overflow-hidden reveal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal-item">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-widest mb-4">
              <HelpCircle size={14} /> Common Questions
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-foreground">
              Frequently Asked <span className="text-gradient-brand">Questions</span>
            </h2>
            <p className="text-muted-foreground text-lg mt-4 leading-relaxed">
              Clear answers about our Kerala tour packages, Palakkad vehicle rentals, international holidays, and booking process.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-glow transition-colors shrink-0"
          >
            Ask a travel expert <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqItems.map((item, i) => (
            <article
              key={item.question}
              style={{ "--reveal-delay": `${i * 75}ms` } as CSSProperties}
              className="reveal-item card-lift p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-soft hover:border-accent/40 hover:shadow-card"
            >
              <h3 className="font-display text-xl sm:text-2xl text-foreground mb-3 leading-snug">
                {item.question}
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
