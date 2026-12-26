import { useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { ILLUSTRATIVE_NOTICE } from '../data/media';
import { EditorialImage } from './EditorialImage';
import { Lightbox } from './Lightbox';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section id="galerija" className="bg-beige/40 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-burgundy/80">
                Vizuali atmosfera
              </p>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.1] text-charcoal">
              Grožio galerija
            </h2>
          </div>

          <p className="max-w-[46ch] text-[13.5px] leading-[1.6] text-charcoal-muted">
            {ILLUSTRATIVE_NOTICE}
          </p>
        </div>

        {/* Redakcinė „masonry“ galerija */}
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 xl:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <figure
              key={item.id}
              className="mb-5 break-inside-avoid xl:mb-6"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Atidaryti nuotrauką: ${item.title}`}
                className="group relative block w-full overflow-hidden bg-beige text-left focus-visible:outline-gold"
              >
                <div className={`w-full overflow-hidden ${item.aspectClass}`}>
                  <EditorialImage
                    src={item.src}
                    alt={item.alt}
                    objectPosition={item.objectPosition}
                    className="h-full w-full"
                    imgClassName={`${
                      item.isDetailCrop ? 'scale-[1.35] group-hover:scale-[1.42]' : 'group-hover:scale-[1.035]'
                    }`}
                  />
                </div>

                {/* Subtilus užvedimo šydas */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-charcoal/70 via-charcoal/15 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <div className="pr-3">
                    <p className="font-serif text-lg leading-tight text-ivory">{item.title}</p>
                    <p className="mt-0.5 text-[11px] text-ivory/80">{item.category}</p>
                  </div>
                  <Expand className="h-4 w-4 shrink-0 text-gold-soft" />
                </div>
              </button>

              <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
                <span className="font-serif text-[18px] font-medium text-charcoal">
                  {item.title}
                </span>
                <span className="text-[11px] text-charcoal-muted whitespace-nowrap shrink-0">
                  Iliustracinė
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <Lightbox
        items={GALLERY_ITEMS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
