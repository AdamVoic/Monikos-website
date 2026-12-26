import { BUSINESS_INFO } from '../data/business';
import { ILLUSTRATIVE_NOTICE } from '../data/media';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-burgundy-dark text-ivory/85">
      {/* Plonas šampano aukso skirtukas */}
      <div aria-hidden="true" className="h-px w-full bg-gold/45" />

      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Logotipas ir pavadinimas */}
          <div className="lg:col-span-4">
            <a href="#pradzia" aria-label={`${BUSINESS_INFO.name} – į pradžią`}>
              <BrandLogo variant="light" />
            </a>
            <p className="mt-5 max-w-[34ch] text-[13.5px] leading-[1.65] text-ivory/70">
              Individualus įvairių veislių šunų kirpimas ir kailio paruošimas
              parodoms Kaune.
            </p>
          </div>

          {/* Navigacija */}
          <div className="lg:col-span-3">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
              Navigacija
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {BUSINESS_INFO.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-ivory/80 transition-colors hover:text-gold-soft"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontaktai */}
          <div className="lg:col-span-3">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
              Kontaktai
            </p>
            <div className="mt-4 space-y-2 text-[14px] text-ivory/80">
              <p>{BUSINESS_INFO.address.streetLine}</p>
              <p>
                {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.postalCode}
              </p>
              <p className="pt-1">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="tabular-nums font-medium text-ivory hover:text-gold-soft"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="text-ivory/75 hover:text-gold-soft break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Darbo laikas */}
          <div className="lg:col-span-2">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
              Darbo laikas
            </p>
            <dl className="mt-4 space-y-2 text-[13.5px]">
              {BUSINESS_INFO.openingHours.map((row) => (
                <div key={row.shortDays} className="flex justify-between gap-3">
                  <dt className="text-ivory/70">{row.shortDays}</dt>
                  <dd className="tabular-nums text-ivory/90">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Apatinė eilutė */}
        <div className="mt-12 flex flex-col gap-3 border-t border-gold/25 pt-7 text-[12px] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {BUSINESS_INFO.name}. Visos teisės saugomos.
          </p>
          <p className="max-w-[56ch] sm:text-right">{ILLUSTRATIVE_NOTICE}</p>
        </div>
      </div>
    </footer>
  );
}
