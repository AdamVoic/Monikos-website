import { Check, ArrowRight } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/media';
import { EditorialImage } from './EditorialImage';

interface ShowGroomingSectionProps {
  onDiscussShowGrooming: () => void;
}

const SHOW_PREP_POINTS = [
  'Kailio būklės ir struktūros įvertinimas',
  'Veislei pritaikytas silueto formavimas ir apdaila',
  'Individualaus paruošimo grafiko aptarimas',
  'Kasdienės kailio priežiūros rekomendacijos namuose',
  'Ramus pasiruošimo planavimas prieš parodos dieną',
];

export function ShowGroomingSection({ onDiscussShowGrooming }: ShowGroomingSectionProps) {
  return (
    <section
      id="parodoms"
      className="relative overflow-hidden bg-burgundy py-20 text-ivory sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kairė: turinys */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                Specializuota kryptis
              </p>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(2.15rem,3.6vw,3.2rem)] font-medium leading-[1.1] text-ivory">
              Šunų paruošimas parodoms
            </h2>

            <p className="mt-6 max-w-[52ch] text-[15.5px] leading-[1.75] text-ivory/85">
              Ruošiant šunį parodai svarbu ne tik pats kirpimas, bet ir nuosekli
              priežiūra, kailio kokybė bei ramus pasiruošimo tempas. Aptariame
              kiekvieną žingsnį pagal jūsų augintinio veislę ir parodos datą.
            </p>

            <ul className="mt-8 space-y-3.5 border-t border-gold/30 pt-7">
              {SHOW_PREP_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[14.5px] text-ivory/90">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 stroke-[1.75] text-gold-soft"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onDiscussShowGrooming}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-ivory px-7 py-3.5 text-[13.5px] font-semibold tracking-[0.03em] text-burgundy transition-colors duration-200 hover:bg-beige"
              >
                <span>Aptarti paruošimą parodai</span>
                <ArrowRight className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Dešinė: close-up nuotrauka */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-3 hidden h-full w-full border border-gold/50 sm:block lg:-top-4 lg:-right-4"
              />
              <div className="relative aspect-[4/3.2] w-full overflow-hidden">
                <EditorialImage
                  src={STUDIO_MEDIA.showGrooming.src}
                  alt={STUDIO_MEDIA.showGrooming.alt}
                  objectPosition="center 28%"
                  fallbackLabel="Paruošimas parodoms"
                  className="h-full w-full shadow-[0_24px_60px_-24px_rgba(0,0,0,0.4)]"
                />
              </div>
              <p className="mt-3 text-right text-[11px] tracking-[0.02em] text-ivory/65">
                Iliustracinė nuotrauka
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
