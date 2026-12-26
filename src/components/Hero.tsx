import { MapPin, ArrowDownRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { STUDIO_MEDIA } from '../data/media';
import { EditorialImage } from './EditorialImage';

export function Hero() {
  return (
    <section
      id="pradzia"
      className="relative overflow-hidden bg-ivory pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-12 lg:pb-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Kairė pusė: redakcinė antraštė ir pagrindiniai veiksmai */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:py-8 xl:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-burgundy/80">
                {BUSINESS_INFO.tagline}
              </p>
            </div>

            <h1 className="mt-6 font-serif text-[clamp(2.5rem,4.6vw,4.15rem)] font-medium leading-[1.06] tracking-[-0.015em] text-charcoal">
              Profesionalus šunų kirpimas su meile ir dėmesiu
            </h1>

            <p className="mt-6 max-w-[50ch] text-[15.5px] leading-[1.7] text-charcoal-muted sm:text-[16.5px]">
              Monikos šunų kirpykloje rūpinamės skirtingų veislių šunų kailiu,
              parenkame individualų kirpimą ir ruošiame augintinius parodoms.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#registracija"
                className="inline-flex items-center justify-center rounded-sm bg-burgundy px-7 py-3.5 text-[13.5px] font-medium tracking-[0.04em] text-ivory transition-colors duration-200 hover:bg-burgundy-dark whitespace-nowrap shrink-0"
              >
                Registruoti augintinį
              </a>
              <a
                href="#paslaugos"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-burgundy/30 bg-transparent px-7 py-3.5 text-[13.5px] font-medium tracking-[0.03em] text-burgundy transition-colors duration-200 hover:border-burgundy hover:bg-beige/60 whitespace-nowrap shrink-0"
              >
                Peržiūrėti paslaugas
                <ArrowDownRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              </a>
            </div>

            {/* Subtilus vietos ir darbo laiko rodiklis */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-gold/25 pt-6 text-[13px] text-charcoal-muted lg:mt-14">
              <a
                href="#kontaktai"
                className="inline-flex items-center gap-1.5 font-medium text-charcoal transition-colors hover:text-burgundy"
              >
                <MapPin className="h-3.5 w-3.5 stroke-[1.6] text-gold" aria-hidden="true" />
                <span>{BUSINESS_INFO.city}</span>
              </a>
              <span aria-hidden="true" className="text-gold/60">·</span>
              <span>I–V 09:00–18:00 · VI 09:00–14:00</span>
              <span aria-hidden="true" className="hidden text-gold/60 sm:inline">·</span>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="tabular-nums font-medium text-burgundy underline-offset-4 hover:underline"
              >
                {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>

          {/* Dešinė pusė: pagrindinis redakcinis portretas su subtiliu aukso rėmeliu */}
          <div className="relative lg:col-span-6 xl:col-span-7">
            <div className="relative mx-auto max-w-[580px] lg:ml-auto lg:mr-0 lg:max-w-none">
              {/* Subtilus aukso rėmelio šešėlis */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-3 hidden h-full w-full border border-gold/45 sm:block lg:-top-4 lg:-right-4"
              />

              <div className="relative aspect-[4/5] w-full sm:aspect-[4/4.6] lg:h-[640px] lg:aspect-auto xl:h-[680px]">
                <EditorialImage
                  src={STUDIO_MEDIA.heroPoodle.src}
                  alt={STUDIO_MEDIA.heroPoodle.alt}
                  loading="eager"
                  fetchPriority="high"
                  objectPosition="center 22%"
                  fallbackLabel="Monikos šunų kirpykla"
                  className="h-full w-full shadow-[0_24px_60px_-28px_rgba(37,35,35,0.28)]"
                />
              </div>

              {/* Subtilus antrinis vipeto portretas (desktop redakcinis akcentas) */}
              <a
                href="#galerija"
                aria-label="Peržiūrėti grožio galeriją"
                className="group absolute -bottom-8 -left-10 hidden w-[176px] border-4 border-ivory bg-ivory shadow-[0_18px_38px_-18px_rgba(37,35,35,0.32)] transition-transform duration-300 hover:-translate-y-1 xl:block"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <EditorialImage
                    src={STUDIO_MEDIA.whippetPortrait.src}
                    alt={STUDIO_MEDIA.whippetPortrait.alt}
                    loading="eager"
                    objectPosition="center 20%"
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                </div>
                <p className="pt-2 text-center text-[10.5px] font-medium tracking-[0.04em] text-charcoal-muted">
                  Trumpaplaukis kailis
                </p>
              </a>

              {/* Aiški iliustracinės nuotraukos žyma */}
              <p className="mt-3 text-right text-[11px] tracking-[0.02em] text-charcoal-muted/80">
                Iliustracinė nuotrauka
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
