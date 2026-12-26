import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duk"
      className="border-t border-gold/20 bg-beige/35 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-burgundy/80">
              Naudinga informacija
            </p>
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
          </div>
          <h2 className="mt-4 font-serif text-[clamp(2.05rem,3.4vw,3.1rem)] font-medium leading-[1.12] text-charcoal">
            Dažniausiai užduodami klausimai
          </h2>
        </div>

        <div className="mt-12 divide-y divide-gold/30 border-y border-gold/30">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-burgundy sm:py-6"
                  >
                    <span className="font-serif text-[22px] font-medium leading-snug text-charcoal sm:text-[25px]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-gold/40 text-burgundy"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4 stroke-[1.6]" />
                      ) : (
                        <Plus className="h-4 w-4 stroke-[1.6]" />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div>
                    <p className="max-w-[68ch] pb-6 text-[15px] leading-[1.72] text-charcoal-muted">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
