import { useState } from 'react';
import {
  Scissors,
  Feather,
  Sparkles,
  Droplets,
  Brush,
  Heart,
  Award,
  Wind,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, type GroomingService } from '../data/services';
import { EditorialImage } from './EditorialImage';
import { ServiceModal } from './ServiceModal';

interface ServicesSectionProps {
  onSelectForBooking: (serviceTitle: string) => void;
}

const SERVICE_ICONS = {
  scissors: Scissors,
  feather: Feather,
  sparkles: Sparkles,
  droplets: Droplets,
  brush: Brush,
  heart: Heart,
  award: Award,
  wind: Wind,
};

export function ServicesSection({ onSelectForBooking }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<GroomingService | null>(null);

  const primaryServices = SERVICES.filter((item) => item.isPubliclyListed);
  const additionalServices = SERVICES.filter((item) => !item.isPubliclyListed);

  return (
    <section
      id="paslaugos"
      className="border-t border-gold/20 bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Skyriaus antraštė */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-burgundy/80">
                Kailio priežiūra ir kirpimas
              </p>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.1] text-charcoal">
              Mūsų paslaugos
            </h2>
          </div>

          <p className="max-w-[44ch] text-[15px] leading-[1.65] text-charcoal-muted">
            Individuali kailio priežiūra pagal jūsų augintinio veislę ir poreikius.
            Kaina ir vizito trukmė aptariami individualiai.
          </p>
        </div>

        {/* 3 pagrindinės viešai nurodytos paslaugos su redakcinėmis nuotraukomis */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-9">
          {primaryServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col border-b border-gold/30 pb-7 transition-colors"
            >
              {service.image && (
                <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-beige">
                  <EditorialImage
                    src={service.image.src}
                    alt={service.image.alt}
                    objectPosition="center 24%"
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </div>
              )}

              <div className="mt-6 flex flex-1 flex-col">
                <div className="flex items-center gap-2.5 text-[11.5px] font-medium tracking-[0.12em] text-charcoal-muted uppercase">
                  <span className="tabular-nums text-gold">{service.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>Pagrindinė paslauga</span>
                </div>

                <h3 className="mt-2.5 font-serif text-[28px] font-medium leading-tight text-charcoal transition-colors group-hover:text-burgundy">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-[14.5px] leading-[1.65] text-charcoal-muted">
                  {service.shortDescription}
                </p>

                <div className="mt-6 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.04em] text-burgundy transition-colors hover:text-burgundy-dark"
                  >
                    <span className="border-b border-gold/60 pb-0.5 transition-colors group-hover:border-burgundy">
                      Plačiau
                    </span>
                    <ArrowUpRight className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 5 papildomos siūlomos paslaugos (aiškiai pažymėtos savininkės patvirtinimui) */}
        <div className="mt-16 pt-4 lg:mt-20">
          <div className="flex flex-col gap-2 border-b border-gold/25 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-serif text-2xl font-medium text-charcoal sm:text-[26px]">
              Papildomos kailio priežiūros procedūros
            </h3>
            <p className="text-[12px] tracking-[0.02em] text-charcoal-muted">
              Siūlomos paslaugos – rekomenduojama patvirtinti prieš vizitą
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-gold/20 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3 xl:grid-cols-5">
            {additionalServices.map((service) => {
              const Icon = SERVICE_ICONS[service.iconKey];
              return (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between py-7 sm:border-b sm:border-gold/20 sm:pr-6 lg:pr-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg tabular-nums text-gold">
                        {service.number}
                      </span>
                      <Icon
                        className="h-4.5 w-4.5 stroke-[1.35] text-burgundy/65 transition-colors group-hover:text-burgundy"
                        aria-hidden="true"
                      />
                    </div>

                    <h4 className="mt-4 font-serif text-[23px] font-medium leading-snug text-charcoal transition-colors group-hover:text-burgundy">
                      {service.title}
                    </h4>

                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-charcoal-muted">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold tracking-[0.03em] text-burgundy transition-colors hover:text-burgundy-dark"
                    >
                      <span className="border-b border-gold/60 pb-0.5">Plačiau</span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onSelectForBooking={onSelectForBooking}
      />
    </section>
  );
}
