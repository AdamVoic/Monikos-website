import { STUDIO_MEDIA } from '../data/media';
import { EditorialImage } from './EditorialImage';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Individualus dėmesys',
    description:
      'Kiekvienas šuo turi savo temperamentą ir poreikius, todėl vizito eigą deriname ramiai ir neskubant.',
  },
  {
    number: '02',
    title: 'Kruopštus kirpimas',
    description:
      'Dėmesys linijoms, proporcijoms ir švariai apdailai – tiek klasikiniam, tiek kasdieniam kirpimui.',
  },
  {
    number: '03',
    title: 'Kailio priežiūra',
    description:
      'Atsižvelgiame į kailio struktūrą, būklę ir parenkame švelnius priežiūros sprendimus.',
  },
  {
    number: '04',
    title: 'Dėmesys augintinio savijautai',
    description:
      'Svarbiausia, kad šuo jaustųsi saugiai, o šeimininkas galėtų pasitikėti sklandžiu bendravimu.',
  },
];

export function AboutSection() {
  return (
    <section id="apie" className="bg-beige/45 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kairė: redakcinė nuotrauka */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -left-3 hidden h-full w-full border border-gold/45 sm:block lg:-bottom-4 lg:-left-4"
              />
              <div className="relative aspect-[4/3.4] w-full overflow-hidden">
                <EditorialImage
                  src={STUDIO_MEDIA.aboutGroomer.src}
                  alt={STUDIO_MEDIA.aboutGroomer.alt}
                  objectPosition="center 25%"
                  className="h-full w-full shadow-[0_22px_50px_-28px_rgba(37,35,35,0.28)]"
                />
              </div>
              <p className="mt-3 text-[11px] tracking-[0.02em] text-charcoal-muted/85">
                Iliustracinė nuotrauka
              </p>
            </div>
          </div>

          {/* Dešinė: tekstas ir principai */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-burgundy/80">
                Požiūris ir darbo kultūra
              </p>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(2.05rem,3.4vw,3rem)] font-medium leading-[1.12] text-charcoal">
              Apie Monikos šunų kirpyklą
            </h2>

            <p className="mt-6 text-[15.5px] leading-[1.75] text-charcoal-muted">
              „Monikos šunų kirpykla“ – tai jauki šunų grožio studija Kaune, kurioje
              derinamas individualus požiūris, pagarba gyvūnui ir dėmesys skirtingiems
              kailio tipams. Kiekvienas vizitas pradedamas nuo trumpo pokalbio su
              šeimininku, kad kirpimo forma ir priežiūra tiksliai atitiktų augintinio
              poreikius.
            </p>

            <p className="mt-4 text-[15.5px] leading-[1.75] text-charcoal-muted">
              Dirbame su įvairių veislių šunimis: nuo kasdienės tvarkingos priežiūros
              iki veislei pritaikyto kirpimo ir atsakingo pasiruošimo parodoms.
              Stengiamės, kad procedūros vyktų ramiai, kruopščiai ir atsižvelgiant į
              kiekvieno šuns komfortą.
            </p>

            {/* Keturi principai – be „kortelės kortelėje“ efekto */}
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-gold/30 pt-8 sm:grid-cols-2">
              {PRINCIPLES.map((item) => (
                <div key={item.number}>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-serif text-base tabular-nums text-gold">
                      {item.number}
                    </span>
                    <h3 className="font-serif text-[21px] font-medium leading-snug text-charcoal">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-charcoal-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
