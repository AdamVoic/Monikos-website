import { STUDIO_MEDIA } from './media';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  objectPosition?: string;
  aspectClass: string;
  isDetailCrop?: boolean;
}

/**
 * Redakcinė galerija su iliustracinėmis nuotraukomis.
 * Kiekvienas įrašas turi aiškią iliustracinę žymą ir yra lengvai pakeičiamas autentiškomis nuotraukomis.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: STUDIO_MEDIA.heroPoodle.src,
    alt: STUDIO_MEDIA.heroPoodle.alt,
    title: 'Nykštukinio pudelio siluetas',
    category: 'Garbanotas kailis · Iliustracinė',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center 25%',
  },
  {
    id: 'gal-2',
    src: STUDIO_MEDIA.toolsFlatlay.src,
    alt: STUDIO_MEDIA.toolsFlatlay.alt,
    title: 'Kirpimo įrankiai ir tekstūros',
    category: 'Studijos detalė · Iliustracinė',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'gal-3',
    src: STUDIO_MEDIA.whippetPortrait.src,
    alt: STUDIO_MEDIA.whippetPortrait.alt,
    title: 'Vipeto grakštus profilis',
    category: 'Trumpas kailis · Iliustracinė',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center 20%',
  },
  {
    id: 'gal-4',
    src: STUDIO_MEDIA.aboutGroomer.src,
    alt: STUDIO_MEDIA.aboutGroomer.alt,
    title: 'Ramus darbas prie stalo',
    category: 'Kirpimo procesas · Iliustracinė',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center 25%',
  },
  {
    id: 'gal-5',
    src: STUDIO_MEDIA.showGrooming.src,
    alt: STUDIO_MEDIA.showGrooming.alt,
    title: 'Kailio šukavimas metalinėmis šukomis',
    category: 'Paruošimas parodai · Iliustracinė',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center 30%',
  },
  {
    id: 'gal-6',
    src: STUDIO_MEDIA.bichonPortrait.src,
    alt: STUDIO_MEDIA.bichonPortrait.alt,
    title: 'Bišono pūstas portretas',
    category: 'Minkštas kailis · Iliustracinė',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center 22%',
  },
  {
    id: 'gal-7',
    src: STUDIO_MEDIA.aboutGroomer.src,
    alt: 'Iliustracinė nuotrauka: stambesnis žirklių darbo prie bišono galvos kadras',
    title: 'Kruopšti žirklių technika',
    category: 'Detalė · Iliustracinė',
    aspectClass: 'aspect-square',
    objectPosition: '46% 42%',
    isDetailCrop: true,
  },
  {
    id: 'gal-8',
    src: STUDIO_MEDIA.showGrooming.src,
    alt: 'Iliustracinė nuotrauka: šviesoje spindinčios švelnaus kailio sruogos',
    title: 'Šilkinė kailio tekstūra',
    category: 'Priežiūros detalė · Iliustracinė',
    aspectClass: 'aspect-[4/3]',
    objectPosition: '62% 35%',
    isDetailCrop: true,
  },
];
