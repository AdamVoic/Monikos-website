import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { type GalleryItem } from '../data/gallery';
import { useEscapeKey } from '../hooks/useEscapeKey';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ items, currentIndex, onClose, onNavigate }: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isOpen = currentIndex !== null;

  useEscapeKey(isOpen, onClose);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onNavigate]);

  if (currentIndex === null) return null;

  const activeItem = items[currentIndex];
  const goPrev = () => onNavigate((currentIndex - 1 + items.length) % items.length);
  const goNext = () => onNavigate((currentIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Galerijos nuotraukos peržiūra"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal/95 p-4 sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.changedTouches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const deltaX = event.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(deltaX) > 45) {
          if (deltaX < 0) goNext();
          else goPrev();
        }
      }}
    >
      {/* Viršutinė juosta */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-4 sm:px-8">
        <span className="text-[12.5px] font-medium tabular-nums tracking-[0.1em] text-ivory/75">
          {currentIndex + 1} / {items.length}
        </span>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Uždaryti peržiūrą"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold-soft"
        >
          <X className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
        </button>
      </div>

      {/* Pagrindinis kadras ir rodyklės */}
      <div className="relative flex w-full max-w-5xl items-center justify-center gap-3 sm:gap-6">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Ankstesnė nuotrauka"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold-soft"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
        </button>

        <figure className="flex max-h-[75vh] w-full flex-col items-center">
          <div className="max-h-[65vh] w-full overflow-hidden flex items-center justify-center">
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              referrerPolicy="no-referrer"
              className="max-h-[65vh] w-auto max-w-full object-contain"
            />
          </div>
          <figcaption className="mt-4 text-center">
            <p className="font-serif text-xl text-ivory">{activeItem.title}</p>
            <p className="mt-1 text-[12px] tracking-[0.04em] text-ivory/65">
              {activeItem.category}
            </p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={goNext}
          aria-label="Kita nuotrauka"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold-soft"
        >
          <ChevronRight className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
