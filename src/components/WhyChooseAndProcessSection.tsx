import { HeartHandshake, Scissors, Sparkles, ShieldCheck } from 'lucide-react';

const REASONS = [
  {
    icon: HeartHandshake,
    title: 'Individualus požiūris',
    description:
      'Kiekvieną vizitą pritaikome pagal jūsų šuns būdą, poreikius ir šeimininko lūkesčius.',
  },
  {
    icon: Scissors,
    title: 'Veislei pritaikytas kirpimas',
    description:
      'Atsižvelgiame į konkrečios veislės kailio augimą, proporcijas ir patogumą kasdienybėje.',
  },
  {
    icon: Sparkles,
    title: 'Kruopšti kailio priežiūra',
    description:
      'Skiriame dėmesio šukavimui, linijų švarai ir patarimams, kaip išlaikyti kailį tvarkingą tarp vizitų.',
  },
  {
    icon: ShieldCheck,
    title: 'Dėmesys augintinio komfortui',
    description:
      'Dirbame ramiai ir atsargiai, kad augintiniui procedūra būtų kuo saugesnė ir malonesnė.',
  },
];

const VISIT_STEPS = [
  {
    number: '01',
    title: 'Registracija',
    description: 'Susisiekite ir suderinkite jums patogų vizito laiką.',
  },
  {
    number: '02',
    title: 'Kailio įvertinimas',
    description: 'Aptarkite kailio būklę ir pageidaujamą kirpimo formą.',
  },
  {
    number: '03',
    title: 'Grožio procedūra',
    description: 'Atliekama sutarta augintinio kirpimo ir kailio priežiūra.',
  },
  {
    number: '04',
    title: 'Rezultatas',
    description: 'Atsiimkite augintinį ir aptarkite tolesnę priežiūrą namuose.',
  },
];

export function WhyChooseAndProcessSection() {
  return (
    <section className="border-t border-gold/20 bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Kodėl verta rinktis */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-burgundy/80">
              Mūsų vertybės
            </p>
          </div>
          <h2 className="mt-4 font-serif text-[clamp(2.05rem,3.4vw,3.1rem)] font-medium leading-[1.1] text-charcoal">
            Kodėl verta rinktis Monikos šunų kirpyklą?
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="border-t border-gold/35 pt-6"
              >
                <Icon
                  className="h-5 w-5 stroke-[1.35] text-burgundy"
                  aria-hidden="true"
                />
                <h3 className="mt-5 font-serif text-[25px] font-medium leading-snug text-charcoal">
                  {reason.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-charcoal-muted">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Kaip vyksta vizitas */}
        <div className="mt-24 border-t border-gold/25 pt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold" />
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-burgundy/80">
                  Vizito eiga
                </p>
              </div>
              <h2 className="mt-4 font-serif text-[clamp(2rem,3.2vw,2.9rem)] font-medium leading-[1.12] text-charcoal">
                Kaip vyksta vizitas?
              </h2>
            </div>
            <p className="max-w-[38ch] text-[14px] text-charcoal-muted">
              Aiški ir rami eiga nuo pirmojo skambučio iki rezultato.
            </p>
          </div>

          <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {/* Subtili jungianti linija desktop ekrane */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[26px] left-[40px] right-[40px] hidden h-px bg-gold/40 lg:block"
            />

            {VISIT_STEPS.map((step) => (
              <div key={step.number} className="relative">
                <div className="inline-flex bg-ivory pr-4">
                  <span className="font-serif text-[46px] font-normal leading-none tabular-nums text-gold">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-[25px] font-medium text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-charcoal-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
