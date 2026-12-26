import heroPoodlePortrait from '../assets/images/hero_poodle_portrait_1798278755568.jpg';
import aboutGroomerStudio from '../assets/images/about_groomer_studio_1798278756124.jpg';
import showGroomingDetail from '../assets/images/show_grooming_detail_1798278756323.jpg';
import breedBichonPortrait from '../assets/images/breed_bichon_portrait_1798278757807.jpg';
import breedWhippetPortrait from '../assets/images/breed_whippet_portrait_1798278757089.jpg';
import galleryToolsFlatlay from '../assets/images/gallery_tools_flatlay_1798278757931.jpg';

export interface MediaAsset {
  src: string;
  alt: string;
  isIllustrative: boolean;
  caption: string;
}

/**
 * Centrinė iliustracinių nuotraukų biblioteka.
 * Norėdami pakeisti nuotraukas tikrais kirpyklos darbais, tiesiog atnaujinkite importus šiame faile.
 */
export const STUDIO_MEDIA = {
  heroPoodle: {
    src: heroPoodlePortrait,
    alt: 'Iliustracinė nuotrauka: tvarkingai apkirptas abrikosinio atspalvio nykštukinis pudelis šviesioje studijoje',
    isIllustrative: true,
    caption: 'Tvarkingai suformuotas garbanotas kailis (iliustracinė nuotrauka)',
  },
  aboutGroomer: {
    src: aboutGroomerStudio,
    alt: 'Iliustracinė nuotrauka: šunų kirpėja ramioje studijoje kruopščiai formuoja balto bišono kailį žirklėmis',
    isIllustrative: true,
    caption: 'Ramus darbas ir individualus dėmesys kiekvienam augintiniui (iliustracinė nuotrauka)',
  },
  showGrooming: {
    src: showGroomingDetail,
    alt: 'Iliustracinė nuotrauka: detalus parodai paruošto kreminio pudelio kailio šukavimas metalinėmis šukomis',
    isIllustrative: true,
    caption: 'Kruopštus kailio paruošimas ir tekstūros išgryninimas (iliustracinė nuotrauka)',
  },
  bichonPortrait: {
    src: breedBichonPortrait,
    alt: 'Iliustracinė nuotrauka: puriai apkirptas baltas bišonas šviesiame smėlio atspalvio fone',
    isIllustrative: true,
    caption: 'Bišono pūstas siluetas ir minkštas kailis (iliustracinė nuotrauka)',
  },
  whippetPortrait: {
    src: breedWhippetPortrait,
    alt: 'Iliustracinė nuotrauka: grakštus trumpaplaukis vipetas profiliu prie šviesios pudrinės sienos',
    isIllustrative: true,
    caption: 'Trumpaplaukės veislės – blizgus ir tvarkingas kailis (iliustracinė nuotrauka)',
  },
  toolsFlatlay: {
    src: galleryToolsFlatlay,
    alt: 'Iliustracinė nuotrauka: profesionalios šunų kirpimo žirklės, medinis šepetys, metalinės šukos ir lininis rankšluostis',
    isIllustrative: true,
    caption: 'Profesionalūs įrankiai ir kasdienė darbo kultūra (iliustracinė nuotrauka)',
  },
} as const satisfies Record<string, MediaAsset>;

export const ILLUSTRATIVE_NOTICE =
  'Šioje svetainėje naudojamos iliustracinės nuotraukos. Jas lengva pakeisti autentiškomis „Monikos šunų kirpyklos“ nuotraukomis.';
