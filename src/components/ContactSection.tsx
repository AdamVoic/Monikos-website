import { Phone, Mail, MapPin, Navigation, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function ContactSection() {
  return (
    <section id="kontaktai" className="bg-burgundy py-20 text-ivory sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kairė: kontaktinė informacija */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                Susisiekite
              </p>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.6vw,3.2rem)] font-medium leading-[1.1] text-ivory">
              {BUSINESS_INFO.name}
            </h2>

            <div className="mt-8 space-y-6 border-t border-gold/30 pt-8">
              {/* Adresas */}
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 stroke-[1.5] text-gold-soft"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[16px] font-medium text-ivory">
                    {BUSINESS_INFO.address.streetLine}
                  </p>
                  <p className="mt-0.5 text-[15px] text-ivory/80">
                    {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.postalCode}
                  </p>
                  <p className="mt-2 max-w-[46ch] text-[12.5px] leading-[1.55] text-ivory/65">
                    {BUSINESS_INFO.address.streetNote}
                  </p>
                </div>
              </div>

              {/* Telefonas */}
              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-1 h-5 w-5 shrink-0 stroke-[1.5] text-gold-soft"
                  aria-hidden="true"
                />
                <div>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-serif text-[28px] font-medium leading-none tabular-nums text-ivory transition-colors hover:text-gold-soft"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              {/* El. paštas */}
              <div className="flex items-start gap-3.5">
                <Mail
                  className="mt-1 h-5 w-5 shrink-0 stroke-[1.5] text-gold-soft"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="text-[15px] text-ivory/90 underline-offset-4 transition-colors hover:text-gold-soft hover:underline break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>

              {/* Darbo laikas */}
              <div className="flex items-start gap-3.5 pt-2">
                <Clock
                  className="mt-1 h-5 w-5 shrink-0 stroke-[1.5] text-gold-soft"
                  aria-hidden="true"
                />
                <div className="w-full max-w-sm">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                    Darbo laikas
                  </p>
                  <dl className="mt-3 space-y-2 text-[14.5px]">
                    {BUSINESS_INFO.openingHours.map((row) => (
                      <div
                        key={row.shortDays}
                        className="flex items-center justify-between border-b border-ivory/10 pb-2 last:border-b-0 last:pb-0"
                      >
                        <dt className="text-ivory/80">{row.shortDays}</dt>
                        <dd
                          className={`tabular-nums font-medium ${
                            row.isClosed ? 'text-rose' : 'text-ivory'
                          }`}
                        >
                          {row.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Veiksmo mygtukai */}
            <div className="mt-10 flex flex-wrap gap-3.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-ivory px-6 py-3 text-[13.5px] font-semibold text-burgundy transition-colors hover:bg-beige"
              >
                <Phone className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                <span>Skambinti</span>
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-ivory/35 px-6 py-3 text-[13.5px] font-medium text-ivory transition-colors hover:border-gold hover:text-gold-soft"
              >
                <Mail className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                <span>Rašyti el. paštu</span>
              </a>
              <a
                href={BUSINESS_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold/60 px-6 py-3 text-[13.5px] font-medium text-gold-soft transition-colors hover:bg-gold hover:text-charcoal"
              >
                <Navigation className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                <span>Gauti maršrutą</span>
              </a>
            </div>
          </div>

          {/* Dešinė: lengvas stilizuotas vietos ir žemėlapio peržiūros blokas */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <a
              href={BUSINESS_INFO.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Atidaryti maršrutą į Monikos šunų kirpyklą Google žemėlapiuose"
              className="group relative block overflow-hidden border border-gold/40 bg-[#4B2B32] p-8 transition-colors hover:border-gold sm:p-10"
            >
              {/* Subtili architektūrinė Kauno gatvių tinklelio iliustracija */}
              <svg
                viewBox="0 0 560 360"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-30 transition-opacity duration-300 group-hover:opacity-45"
              >
                <path
                  d="M0 90L560 118M0 178L560 162M0 264L560 292"
                  stroke="#B99B69"
                  strokeWidth="1"
                />
                <path
                  d="M110 0L84 360M248 0L272 360M418 0L392 360"
                  stroke="#B99B69"
                  strokeWidth="1"
                />
                <path
                  d="M170 0L335 360"
                  stroke="#FAF7F1"
                  strokeWidth="2.2"
                  strokeOpacity="0.45"
                />
                <path
                  d="M40 212C185 190 365 170 530 142"
                  stroke="#FAF7F1"
                  strokeWidth="2.2"
                  strokeOpacity="0.45"
                />
                <circle
                  cx="266"
                  cy="174"
                  r="58"
                  stroke="#B99B69"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle cx="266" cy="174" r="18" fill="#B99B69" fillOpacity="0.22" />
              </svg>

              <div className="relative z-10 flex min-h-[280px] flex-col items-center justify-center text-center sm:min-h-[340px]">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-burgundy/95 shadow-lg">
                  <MapPin className="h-6 w-6 stroke-[1.6] text-gold-soft" aria-hidden="true" />
                </span>

                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                  Šilainiai · Kaunas
                </p>
                <p className="mt-2 font-serif text-[28px] font-medium leading-tight text-ivory">
                  {BUSINESS_INFO.address.streetLine}
                </p>
                <p className="mt-1 text-[14px] text-ivory/75">
                  Kaunas, {BUSINESS_INFO.address.postalCode}
                </p>

                <span className="mt-7 inline-flex items-center gap-2 border-b border-gold pb-1 text-[13px] font-medium tracking-[0.04em] text-gold-soft transition-colors group-hover:text-ivory">
                  <span>Atidaryti Google Maps žemėlapyje</span>
                  <Navigation className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
