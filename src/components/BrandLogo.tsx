import { BUSINESS_INFO } from '../data/business';

interface BrandLogoProps {
  variant?: 'default' | 'light' | 'compact';
  className?: string;
}

/**
 * Originalus „Monikos šunų kirpykla“ logotipas:
 * Rafinuota M monograma su subtiliu kirpimo žirklių motyvu.
 */
export function BrandLogo({ variant = 'default', className = '' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const isCompact = variant === 'compact';

  const markBg = isLight ? '#FAF7F1' : '#59343C';
  const markStroke = isLight ? '#59343C' : '#FAF7F1';
  const accentStroke = '#B99B69';
  const primaryText = isLight ? 'text-ivory' : 'text-burgundy';
  const secondaryText = isLight ? 'text-gold-soft' : 'text-charcoal-muted';

  return (
    <span className={`inline-flex items-center gap-3 select-none shrink-0 ${className}`}>
      <svg
        width={isCompact ? 34 : 40}
        height={isCompact ? 34 : 40}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="48" height="48" rx="4" fill={markBg} />
        <rect
          x="3.5"
          y="3.5"
          width="41"
          height="41"
          rx="2"
          stroke={accentStroke}
          strokeOpacity="0.6"
          strokeWidth="0.85"
        />
        {/* Monograma M */}
        <path
          d="M12.5 33.5V16L24 27.5L35.5 16V33.5"
          stroke={markStroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtilus žirklių kryžiavimosi ir žiedelių akcentas */}
        <path
          d="M20.5 11L27.5 18M27.5 11L20.5 18"
          stroke={accentStroke}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="19.6" cy="10.2" r="1.55" stroke={accentStroke} strokeWidth="1.1" />
        <circle cx="28.4" cy="10.2" r="1.55" stroke={accentStroke} strokeWidth="1.1" />
        <path
          d="M16.5 37.5H31.5"
          stroke={accentStroke}
          strokeOpacity="0.7"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-serif font-semibold tracking-[0.14em] whitespace-nowrap ${
            isCompact ? 'text-[17px]' : 'text-[19px] lg:text-[20px]'
          } ${primaryText}`}
        >
          {BUSINESS_INFO.wordmarkTop}
        </span>
        <span
          className={`font-sans font-medium tracking-[0.2em] whitespace-nowrap mt-1 ${
            isCompact ? 'text-[8px]' : 'text-[8.5px] lg:text-[9px]'
          } ${secondaryText}`}
        >
          {BUSINESS_INFO.wordmarkBottom}
        </span>
      </span>
    </span>
  );
}
