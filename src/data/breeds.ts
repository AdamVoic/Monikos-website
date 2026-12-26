import { STUDIO_MEDIA, type MediaAsset } from './media';

export interface BreedCareExample {
  id: string;
  name: string;
  coatType: string;
  careRhythm: string;
  summary: string;
  tips: string[];
  recommendedService: string;
  image?: MediaAsset;
  /** Naudojama subtiliam tipografiniam-botaniniam atvaizdavimui, kai nėra unikalios nuotraukos */
  coatPattern: 'curly' | 'plush' | 'wire' | 'silky' | 'double' | 'feathered';
  swatchTone: string;
}

/**
 * Bendriniai veislių kailio priežiūros pavyzdžiai.
 * Tai nėra garantuotas realių kirpyklos klientų sąrašas – tik edukacinės gairės šeimininkams.
 */
export const BREED_CARE_EXAMPLES: BreedCareExample[] = [
  {
    id: 'pudelis',
    name: 'Pudelis',
    coatType: 'Tankus, garbanotas kailis',
    careRhythm: 'Reguliarus šukavimas ir periodiškas kirpimas',
    summary:
      'Pudelio kailis nuolat auga ir mažai šeriasi, tačiau be kruopštaus šukavimo linkęs veltis ties ausimis, pažastimis ir letenėlėmis.',
    tips: [
      'Šukuoti švelniai iki pat odos, skiriant kailį sluoksniais',
      'Derinti reguliarų kirpimo grafiką pagal norimą ilgį',
      'Atkreipti dėmesį į ausų ir snukučio zonos švarą',
    ],
    recommendedService: 'Veislinis kirpimas',
    image: STUDIO_MEDIA.heroPoodle,
    coatPattern: 'curly',
    swatchTone: '#E6D6C2',
  },
  {
    id: 'bisonas',
    name: 'Bišonas',
    coatType: 'Purus, minkštas dvigubas kailis',
    careRhythm: 'Dažnas iššukavimas ir formos palaikymas',
    summary:
      'Bišono žavesys – tolygus, purus siluetas. Kad šviesus kailis išliktų purus ir be sąvėlų, jam reikalinga švelni reguliari priežiūra.',
    tips: [
      'Po pasivaikščiojimų drėgnu oru nusausinti ir lengvai iššukuoti letenėles',
      'Reguliariai tvarkyti sritį aplink akis',
      'Palaikyti purumą šukomis su ilgais, švelniais dantukais',
    ],
    recommendedService: 'Šunų kirpimas',
    image: STUDIO_MEDIA.bichonPortrait,
    coatPattern: 'plush',
    swatchTone: '#F2ECE3',
  },
  {
    id: 'snauceris',
    name: 'Šnauceris',
    coatType: 'Šiurkščiaplaukis kailis ir minkštesnė pavilnė',
    careRhythm: 'Veislei būdingos linijos ir barzdos priežiūra',
    summary:
      'Šnaucerio išvaizdą formuoja aiškus siluetas, tvarkingi antakiai ir prižiūrėta barzda. Priežiūros būdas parenkamas pagal kailio tekstūrą.',
    tips: [
      'Po valgio ir pasivaikščiojimų nuvalyti bei iššukuoti barzdą',
      'Stebėti kailio tankumą ant kojų, kad nesusidarytų mazgeliai',
      'Aptarti, ar tinkamesnis klasikinis, ar kasdienis kirpimo būdas',
    ],
    recommendedService: 'Veislinis kirpimas',
    coatPattern: 'wire',
    swatchTone: '#DFD7CD',
  },
  {
    id: 'jorksyro-terjeras',
    name: 'Jorkšyro terjeras',
    coatType: 'Ilgesnis, šilkinis kailis be gausios pavilnės',
    careRhythm: 'Švelnus kasdienis šukavimas ir akių zonos priežiūra',
    summary:
      'Plonas šilkinis kailis greitai reaguoja į trintį nuo antkaklių ir rūbelių, todėl svarbu pasirinkti patogų ilgį ir švelnią rutiną.',
    tips: [
      'Naudoti lengvas, kailio neapsunkinančias priežiūros priemones',
      'Šukuoti atsargiai nuo galiukų kylant link šaknų',
      'Reguliariai patrumpinti plaukelius tarp akių, kad netrukdytų matyti',
    ],
    recommendedService: 'Šunų kirpimas',
    coatPattern: 'silky',
    swatchTone: '#E8D9CA',
  },
  {
    id: 'si-cu',
    name: 'Ši cu',
    coatType: 'Ilgas, tankus krintantis kailis',
    careRhythm: 'Sluoksninis iššukavimas ir higiena aplink snukutį',
    summary:
      'Ši cu kailis gali būti auginamas ilgesnis arba kerpamas praktišku kasdieniu ilgiu. Svarbiausia – patogumas ir tvarkinga akių bei letenėlių sritis.',
    tips: [
      'Ypatingą dėmesį skirti zonai už ausų ir ant pilvo',
      'Esant ilgam kailiui, palaikyti plaukų švarą aplink akis',
      'Suplanuoti kirpimo dažnumą pagal šeimos gyvenimo ritmą',
    ],
    recommendedService: 'Šunų kirpimas',
    coatPattern: 'double',
    swatchTone: '#E7DDD3',
  },
  {
    id: 'koker-spanielis',
    name: 'Koker spanielis',
    coatType: 'Šilkinis kailis su ilgesniais papuošimais',
    careRhythm: 'Ausų, krūtinės ir letenėlių zonos šukavimas',
    summary:
      'Koker spanielio ilgos ausys ir puošnus kailis ant kojų reikalauja atidumo po pasivaikščiojimų gamtoje – ten dažniausiai užsilaiko šapeliai ir drėgmė.',
    tips: [
      'Po pasivaikščiojimų patikrinti kailį ant ausų ir tarpupirščių',
      'Švelniai iššukuoti ilgesnius plaukus ant kojų ir pilvo',
      'Aptarti parodinį arba praktišką kasdienį kirpimo variantą',
    ],
    recommendedService: 'Paruošimas parodoms',
    coatPattern: 'feathered',
    swatchTone: '#E5D3C1',
  },
];
