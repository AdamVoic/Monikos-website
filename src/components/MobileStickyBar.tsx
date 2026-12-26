import { Phone, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function MobileStickyBar() {
  return (
    <div
      role="region"
      aria-label="Greitieji veiksmai"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/35 bg-ivory/98 backdrop-blur-md shadow-[0_-4px_20px_rgba(37,35,35,0.08)] md:hidden"
    >
      <div className="grid h-14 grid-cols-2 divide-x divide-gold/25">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="flex items-center justify-center gap-2 text-[13.5px] font-semibold text-burgundy transition-colors active:bg-beige"
        >
          <Phone className="h-4 w-4 stroke-[1.7] text-gold" aria-hidden="true" />
          <span>Skambinti</span>
        </a>
        <a
          href="#registracija"
          className="flex items-center justify-center gap-2 bg-burgundy text-[13.5px] font-semibold text-ivory transition-colors active:bg-burgundy-dark"
        >
          <Calendar className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
          <span>Registruotis</span>
        </a>
      </div>
    </div>
  );
}
