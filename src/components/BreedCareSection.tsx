import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BREED_CARE_EXAMPLES, type BreedCareExample } from '../data/breeds';
import { EditorialImage } from './EditorialImage';

interface BreedCareSectionProps {
  onSelectBreedService: (breedName: string, recommendedService: string) => void;
}

/**
 * Rafinuotas iliustracinis-tipografinis kailio struktūros kortelės vaizdas veislėms,
 * kurioms nepriskirta atskira unikalios studijos nuotrauka.
 */
function CoatTexturePlate({ breed }: { breed: BreedCareExample }) {
  return (
    <div
      className="relative flex aspect-[4/4.6] w-full flex-col justify-between overflow-hidden border border-gold/30 p-8 sm:p-10"
      style={{ backgroundColor: breed.swatchTone }}
    >
      {/* Subtilus geometrinis botaninis motyvas */}
      <svg
        viewBox="0 0 320 360"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.38]"
      >
        {breed.coatPattern === 'wire' && (
          <>
            <path d="M40 70L280 50M30 110L290 92M45 150L275 135M35 195L285 178M40 235L280 220M30 278L290 264" stroke="#59343C" strokeWidth="0.7" />
            <circle cx="160" cy="180" r="88" stroke="#B99B69" strokeWidth="0.8" strokeDasharray="4 6" />
          </>
        )}
        {breed.coatPattern === 'silky' && (
          <>
            <path d="M70 0C95 110 60 220 110 360M115 0C140 115 100 225 150 360M160 0C185 120 145 230 195 360M205 0C230 125 190 235 240 360" stroke="#59343C" strokeWidth="0.65" />
            <circle cx="160" cy="180" r="95" stroke="#B99B69" strokeWidth="0.75" />
          </>
        )}
        {breed.coatPattern === 'double' && (
          <>
            <ellipse cx="160" cy="180" rx="115" ry="135" stroke="#59343C" strokeWidth="0.7" />
            <ellipse cx="160" cy="180" rx="82" ry="102" stroke="#B99B69" strokeWidth="0.7" />
            <ellipse cx="160" cy="180" rx="50" ry="66" stroke="#59343C" strokeWidth="0.6" strokeDasharray="3 5" />
          </>
        )}
        {breed.coatPattern === 'feathered' && (
          <>
            <path d="M60 320C95 210 155 110 250 40" stroke="#59343C" strokeWidth="0.85" />
            <path d="M90 290C115 265 135 248 165 235M120 235C148 208 175 190 205 182M152 178C178 152 204 134 232 126" stroke="#B99B69" strokeWidth="0.8" />
            <path d="M92 260C82 226 86 196 102 172M130 205C120 172 124 142 142 118M168 150C158 118 162 88 180 64" stroke="#B99B69" strokeWidth="0.75" />
          </>
        )}
        {(breed.coatPattern === 'curly' || breed.coatPattern === 'plush') && (
          <circle cx="160" cy="180" r="92" stroke="#59343C" strokeWidth="0.7" />
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy/80">
        <span>Kailio kortelė</span>
        <span>Pavyzdys</span>
      </div>

      <div className="relative z-10 my-auto py-8 text-center">
        <p className="font-serif text-[clamp(2.2rem,3.4vw,3rem)] font-medium leading-tight text-burgundy">
          {breed.name}
        </p>
        <div aria-hidden="true" className="mx-auto my-4 h-px w-12 bg-gold" />
        <p className="mx-auto max-w-[26ch] text-[13.5px] leading-relaxed text-charcoal/85">
          {breed.coatType}
        </p>
      </div>

      <p className="relative z-10 text-center text-[11px] tracking-[0.04em] text-charcoal-muted">
        Bendrinės priežiūros gairės
      </p>
    </div>
  );
}

export function BreedCareSection({ onSelectBreedService }: BreedCareSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(BREED_CARE_EXAMPLES[0].id);

  const activeBreed =
    BREED_CARE_EXAMPLES.find((breed) => breed.id === selectedId) ??
    BREED_CARE_EXAMPLES[0];

  return (
    <section
      id="veisles"
      className="border-t border-gold/20 bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-burgundy/80">
                Priežiūros gairės
              </p>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(2.05rem,3.4vw,3.1rem)] font-medium leading-[1.1] text-charcoal">
              Skirtingos veislės – skirtinga priežiūra
            </h2>
          </div>

          <p className="max-w-[46ch] text-[14.5px] leading-[1.65] text-charcoal-muted">
            Žemiau pateikiame kelių populiarių veislių kailio priežiūros pavyzdžius.
            Tai bendrinės rekomendacijos, o ne kirpyklos klientų nuotraukų galerija.
          </p>
        </div>

        {/* Interaktyvus veislių pasirinkimas */}
        <div
          role="tablist"
          aria-label="Pasirinkite šuns veislę"
          className="mt-10 flex flex-wrap gap-2 border-b border-gold/25 pb-4"
        >
          {BREED_CARE_EXAMPLES.map((breed) => {
            const isSelected = breed.id === activeBreed.id;
            return (
              <button
                key={breed.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedId(breed.id)}
                className={`rounded-sm px-4 py-2 text-[13.5px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-burgundy text-ivory'
                    : 'bg-beige/60 text-charcoal hover:bg-beige hover:text-burgundy'
                }`}
              >
                {breed.name}
              </button>
            );
          })}
        </div>

        {/* Pasirinktos veislės detalė */}
        <div
          role="tabpanel"
          className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-5">
            {activeBreed.image ? (
              <div>
                <div className="relative aspect-[3/3.6] w-full overflow-hidden">
                  <EditorialImage
                    src={activeBreed.image.src}
                    alt={activeBreed.image.alt}
                    objectPosition="center 22%"
                    className="h-full w-full shadow-[0_20px_50px_-28px_rgba(37,35,35,0.28)]"
                  />
                </div>
                <p className="mt-3 text-[11px] text-charcoal-muted">
                  Iliustracinė nuotrauka – veislės kailio pavyzdys
                </p>
              </div>
            ) : (
              <CoatTexturePlate breed={activeBreed} />
            )}
          </div>

          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold">
              {activeBreed.coatType}
            </p>
            <h3 className="mt-2 font-serif text-[clamp(2rem,3vw,2.85rem)] font-medium leading-tight text-charcoal">
              {activeBreed.name}
            </h3>

            <p className="mt-5 max-w-[56ch] text-[15.5px] leading-[1.75] text-charcoal-muted">
              {activeBreed.summary}
            </p>

            <div className="mt-7 border-t border-gold/25 pt-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-burgundy">
                Rekomenduojama priežiūra namuose ir salone
              </p>
              <ul className="mt-4 space-y-2.5 text-[14.5px] text-charcoal-muted">
                {activeBreed.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 stroke-[1.7] text-gold"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-gold/20 pt-6">
              <div className="text-[13px]">
                <span className="text-charcoal-muted">Priežiūros ritmas: </span>
                <span className="font-medium text-charcoal">{activeBreed.careRhythm}</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectBreedService(activeBreed.name, activeBreed.recommendedService)
                }
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-burgundy transition-colors hover:text-burgundy-dark"
              >
                <span className="border-b border-burgundy/50 pb-0.5">
                  Teirautis dėl {activeBreed.name.toLowerCase()} priežiūros
                </span>
                <ArrowUpRight className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
