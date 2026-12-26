import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { BrandLogo } from './BrandLogo';
import { useEscapeKey } from '../hooks/useEscapeKey';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEscapeKey(isMobileMenuOpen, () => setIsMobileMenuOpen(false));

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-gold/25 bg-ivory/95 backdrop-blur-md shadow-[0_1px_16px_rgba(89,52,60,0.05)]'
          : 'border-b border-gold/20 bg-ivory'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:h-[76px] lg:gap-8 lg:px-10">
        {/* Kairė: Monikos logotipas */}
        <a
          href="#pradzia"
          aria-label={`${BUSINESS_INFO.name} – į pradžią`}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-gold"
        >
          <span className="hidden sm:inline-flex">
            <BrandLogo variant="default" />
          </span>
          <span className="inline-flex sm:hidden">
            <BrandLogo variant="compact" />
          </span>
        </a>

        {/* Centras/dešinė: Navigacija (desktop) */}
        <nav
          aria-label="Pagrindinė navigacija"
          className="hidden items-center gap-6 xl:gap-8 lg:flex"
        >
          {BUSINESS_INFO.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-[13.5px] font-medium tracking-[0.02em] text-charcoal/85 transition-colors duration-200 hover:text-burgundy whitespace-nowrap shrink-0"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        {/* Dešinė: Pagrindinis veiksmas + mobilus meniu */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#registracija"
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-burgundy px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] text-ivory transition-colors duration-200 hover:bg-burgundy-dark whitespace-nowrap shrink-0"
          >
            Registruotis
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMobileMenuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold/35 text-burgundy transition-colors hover:bg-beige lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobilus navigacijos meniu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-x-0 top-14 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-gold/25 bg-ivory px-6 py-8 lg:hidden"
        >
          <nav aria-label="Mobilioji navigacija" className="flex flex-col divide-y divide-gold/20">
            {BUSINESS_INFO.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex items-center justify-between py-4 font-serif text-2xl font-medium text-charcoal transition-colors hover:text-burgundy"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="h-px w-6 bg-gold/60" />
              </a>
            ))}
          </nav>

          <div className="mt-8 space-y-4 border-t border-gold/25 pt-6 pb-16">
            <a
              href="#registracija"
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center rounded-sm bg-burgundy px-6 py-3.5 text-sm font-medium tracking-[0.04em] text-ivory transition-colors hover:bg-burgundy-dark"
            >
              Registruoti augintinį
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center gap-2.5 rounded-sm border border-burgundy/30 px-6 py-3.5 text-sm font-medium text-burgundy transition-colors hover:bg-beige"
            >
              <Phone className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              <span className="tabular-nums">{BUSINESS_INFO.phone}</span>
            </a>
            <div className="pt-2 text-center text-xs text-charcoal-muted">
              <p>{BUSINESS_INFO.address.streetLine}</p>
              <p className="mt-0.5">{BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.postalCode}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
