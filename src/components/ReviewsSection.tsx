import { ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function ReviewsSection() {
  return (
    <section
      id="atsiliepimai"
      className="border-t border-gold/20 bg-ivory py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[920px] px-4 text-center sm:px-6 lg:px-10">
        <div className="inline-flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-burgundy/80">
            Klientų patirtys
          </p>
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
        </div>

        <h2 className="mt-4 font-serif text-[clamp(2.05rem,3.4vw,3rem)] font-medium leading-[1.12] text-charcoal">
          Klientų atsiliepimai
        </h2>

        <p className="mx-auto mt-5 max-w-[54ch] text-[15.5px] leading-[1.7] text-charcoal-muted">
          Vertiname tikrus ir patikrintus šeimininkų atsiliepimus. Šioje skiltyje
          neskelbiame išgalvotų komentarų ar įvertinimų – viešai prieinamus
          atsiliepimus galite peržiūrėti „Google“ žemėlapiuose.
        </p>

        <div className="mt-9">
          <a
            href={BUSINESS_INFO.maps.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-burgundy px-7 py-3.5 text-[13.5px] font-medium tracking-[0.03em] text-burgundy transition-colors duration-200 hover:bg-burgundy hover:text-ivory"
          >
            <span>Peržiūrėti Google atsiliepimus</span>
            <ExternalLink className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
