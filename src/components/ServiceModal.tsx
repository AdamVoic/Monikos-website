import { useEffect, useRef } from 'react';
import { X, Phone, Check } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { type GroomingService } from '../data/services';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { EditorialImage } from './EditorialImage';

interface ServiceModalProps {
  service: GroomingService | null;
  onClose: () => void;
  onSelectForBooking: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onSelectForBooking }: ServiceModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEscapeKey(Boolean(service), onClose);

  useEffect(() => {
    if (service) {
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [service]);

  if (!service) return null;

  const handleBookClick = () => {
    onSelectForBooking(service.title);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-ivory shadow-[0_30px_80px_-20px_rgba(37,35,35,0.45)] border border-gold/30">
        {/* Uždarymo mygtukas */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Uždaryti paslaugos langą"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold/35 bg-ivory/90 text-burgundy transition-colors hover:bg-beige"
        >
          <X className="h-4.5 w-4.5 stroke-[1.6]" aria-hidden="true" />
        </button>

        {service.image && (
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-gold/20">
            <EditorialImage
              src={service.image.src}
              alt={service.image.alt}
              objectPosition="center 28%"
              className="h-full w-full"
            />
          </div>
        )}

        <div className="p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] font-medium uppercase tracking-[0.16em] text-burgundy/75">
            <span className="tabular-nums">{service.number}</span>
            <span aria-hidden="true" className="text-gold">·</span>
            <span>{service.statusLabel}</span>
          </div>

          <h3
            id="service-modal-title"
            className="mt-3 pr-10 font-serif text-3xl font-medium leading-tight text-charcoal sm:text-4xl"
          >
            {service.title}
          </h3>

          <p className="mt-4 text-[15px] leading-[1.7] text-charcoal-muted">
            {service.fullDescription}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-gold/25 pt-6 sm:grid-cols-2">
            <div>
              <h4 className="font-serif text-xl font-medium text-burgundy">
                Tinkami kailio tipai
              </h4>
              <ul className="mt-3 space-y-2 text-[14px] text-charcoal-muted">
                {service.coatTypes.map((type) => (
                  <li key={type} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-3.5 w-3.5 shrink-0 stroke-[1.8] text-gold"
                      aria-hidden="true"
                    />
                    <span>{type}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-xl font-medium text-burgundy">
                Ką apima procedūra
              </h4>
              <ul className="mt-3 space-y-2 text-[14px] text-charcoal-muted">
                {service.procedureSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-burgundy/70"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-6 border-t border-gold/20 pt-5 text-[13px] leading-[1.6] text-charcoal-muted">
            {service.consultationNote}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleBookClick}
              className="inline-flex items-center justify-center rounded-sm bg-burgundy px-6 py-3 text-[13.5px] font-medium tracking-[0.03em] text-ivory transition-colors hover:bg-burgundy-dark"
            >
              Teirautis dėl šios paslaugos
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-burgundy/30 px-6 py-3 text-[13.5px] font-medium text-burgundy transition-colors hover:bg-beige"
            >
              <Phone className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              <span className="tabular-nums">{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
