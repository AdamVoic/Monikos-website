import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'auto' | 'low';
  fallbackLabel?: string;
}

/**
 * Atsparus nuotraukų komponentas su subtiliu atsarginiu fonu,
 * jei nuotrauka dėl kokių nors priežasčių neužsikrautų.
 */
export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackLabel = 'Monikos šunų kirpykla',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-beige ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-beige to-beige-deep p-6 text-center text-burgundy/70"
        >
          <Scissors className="h-7 w-7 stroke-[1.25] text-gold" aria-hidden="true" />
          <span className="font-serif text-lg text-burgundy">{fallbackLabel}</span>
          <span className="max-w-[200px] text-xs text-charcoal-muted">
            Iliustracinė nuotrauka laikinai nepasiekiama
          </span>
        </div>
      )}
    </div>
  );
}
