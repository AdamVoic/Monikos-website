import { STUDIO_MEDIA, type MediaAsset } from './media';

export interface GroomingService {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  /** true = viešai nurodyta paslauga; false = papildoma siūloma paslauga, kurią savininkė gali patvirtinti */
  isPubliclyListed: boolean;
  statusLabel: string;
  coatTypes: string[];
  procedureSteps: string[];
  consultationNote: string;
  image?: MediaAsset;
  iconKey:
    | 'scissors'
    | 'award'
    | 'sparkles'
    | 'droplets'
    | 'brush'
    | 'heart'
    | 'feather'
    | 'wind';
}

export const SERVICES: GroomingService[] = [
  {
    id: 'sunu-kirpimas',
    number: '01',
    title: 'Šunų kirpimas',
    shortDescription:
      'Individualus kirpimas, pritaikytas jūsų augintinio kailio struktūrai, gyvenimo būdui ir šeimininko pageidavimams.',
    fullDescription:
      'Kiekvienas šuo turi skirtingą kailio tankumą, augimo kryptį ir jautrumą. Prieš pradedant darbą aptariame jūsų lūkesčius, įvertiname kailio būklę ir parenkame patogų, lengvai prižiūrimą bei estetišką kirpimo ilgį.',
    isPubliclyListed: true,
    statusLabel: 'Pagrindinė paslauga',
    coatTypes: [
      'Garbanotas ir minkštas kailis',
      'Ilgesnis šilkinis kailis',
      'Mišrus ir tankus kasdienis kailis',
    ],
    procedureSteps: [
      'Trumpa konsultacija ir kailio būklės įvertinimas',
      'Formos ir ilgio suderinimas pagal augintinio patogumą',
      'Kruopštus kirpimas mašinėle ir (arba) žirklėmis',
      'Baigiamoji silueto korekcija ir priežiūros rekomendacijos',
    ],
    consultationNote:
      'Kaina ir vizito trukmė priklauso nuo šuns dydžio, veislės ir kailio būklės. Tikslesnę informaciją aptariame telefonu.',
    image: STUDIO_MEDIA.heroPoodle,
    iconKey: 'scissors',
  },
  {
    id: 'veislinis-kirpimas',
    number: '02',
    title: 'Veislinis kirpimas',
    shortDescription:
      'Silueto ir kailio linijų formavimas atsižvelgiant į konkrečios veislės ypatumus bei proporcijas.',
    fullDescription:
      'Veislinis kirpimas padeda pabrėžti natūralią šuns anatomiją, veislei būdingas linijas ir išraiškingą išvaizdą. Atliekant procedūrą atsižvelgiama į konkrečios veislės kailio tipą bei šeimininko pageidavimą dėl klasikinio ar kiek praktiškesnio varianto.',
    isPubliclyListed: true,
    statusLabel: 'Pagrindinė paslauga',
    coatTypes: [
      'Pudeliai ir bišonai',
      'Šnauceriai ir terjerai',
      'Spanieliai, ši cu ir kitos veislės',
    ],
    procedureSteps: [
      'Veislės proporcijų ir kailio struktūros įvertinimas',
      'Pagrindinių linijų paruošimas ir iššukavimas',
      'Detalus kirpimas žirklėmis atsižvelgiant į veislės charakterį',
      'Patarimai, kaip išlaikyti formą tarp vizitų',
    ],
    consultationNote:
      'Prieš vizitą verta pasakyti augintinio veislę ir ar pageidaujate klasikinio, ar kasdienio patogaus varianto.',
    image: STUDIO_MEDIA.aboutGroomer,
    iconKey: 'feather',
  },
  {
    id: 'paruosimas-parodoms',
    number: '03',
    title: 'Paruošimas parodoms',
    shortDescription:
      'Kailio paruošimas ir priežiūros konsultacijos planuojantiems dalyvauti šunų parodose.',
    fullDescription:
      'Parodinis paruošimas reikalauja nuoseklumo ir dėmesio smulkmenoms. Vizito metu įvertinama esama kailio būklė, aptariamas paruošimo grafikas, parenkamas veislei tinkamas kirpimas arba priežiūros eiga ir pasidalijama rekomendacijomis kasdieniam kailio išlaikymui.',
    isPubliclyListed: true,
    statusLabel: 'Pagrindinė paslauga',
    coatTypes: [
      'Parodinių veislių garbanotas, ilgas ir dvigubas kailis',
      'Šiurkščiaplaukių ir trumpaplaukių veislių kailio paruošimas',
    ],
    procedureSteps: [
      'Kailio kokybės ir augimo stadijos aptarimas',
      'Paruošimo grafiko ir procedūrų suplanavimas',
      'Veislei pritaikytas kailio formavimas ir apdaila',
      'Rekomendacijos kailio apsaugai iki parodos dienos',
    ],
    consultationNote:
      'Rekomenduojame dėl paruošimo parodai kreiptis iš anksto, kad būtų galima ramiai suplanuoti reikiamus vizitus.',
    image: STUDIO_MEDIA.showGrooming,
    iconKey: 'sparkles',
  },
  {
    id: 'maudymas-ir-dziovinimas',
    number: '04',
    title: 'Maudymas ir džiovinimas',
    shortDescription:
      'Švelnus maudymas, kruopštus džiovinimas ir kailio paruošimas tolesniam formavimui.',
    fullDescription:
      'Švarus ir tinkamai išdžiovintas kailis yra gražaus kirpimo pagrindas. Procedūra apima kailio tipui pritaikytą plovimą, švelnų išskalavimą ir tolygų džiovinimą šukuojant, kad kailis išliktų purus ir nesusivėlęs.',
    isPubliclyListed: false,
    statusLabel: 'Siūloma paslauga (patvirtinimui)',
    coatTypes: ['Visi kailio tipai – nuo trumpo iki ilgo ir tankaus'],
    procedureSteps: [
      'Kailio sudrėkinimas ir parinktas plovimas',
      'Kruopštus išskalavimas ir nusausinimas rankšluosčiu',
      'Tolygus džiovinimas švelnia oro srove',
      'Baigiamasis iššukavimas',
    ],
    consultationNote:
      'Tai papildoma siūloma paslauga – tikslią sudėtį ir prieinamumą patvirtinkite telefonu prieš vizitą.',
    iconKey: 'droplets',
  },
  {
    id: 'kailio-issukavimas',
    number: '05',
    title: 'Kailio iššukavimas',
    shortDescription:
      'Negyvo kailio šalinimas, sąvėlų iššukavimas ir tvarkingos kailio išvaizdos palaikymas.',
    fullDescription:
      'Reguliarus ir švelnus iššukavimas padeda išvengti sąvėlų, pagerina odos vėdinimą ir leidžia kailiui atrodyti sveikai bei lengvai. Ypač aktualu pereinamuoju sezonu ir auginantiems ilgaplaukius šunis.',
    isPubliclyListed: false,
    statusLabel: 'Siūloma paslauga (patvirtinimui)',
    coatTypes: [
      'Ilgas ir šilkinis kailis',
      'Pūstas garbanotas kailis',
      'Dvigubas tankus kailis su pavilne',
    ],
    procedureSteps: [
      'Sąvėlų ir tankesnių zonų įvertinimas',
      'Atsargus sluoksninis iššukavimas',
      'Atpalaiduoto plauko pašalinimas',
      'Patarimai dėl kasdienio šukavimo namuose',
    ],
    consultationNote:
      'Tai papildoma siūloma paslauga – pasiteiraukite telefonu apie pritaikymą jūsų šuns kailio būklei.',
    iconKey: 'brush',
  },
  {
    id: 'higieninis-kirpimas',
    number: '06',
    title: 'Higieninis kirpimas',
    shortDescription:
      'Praktiška jautrių vietų, pėdučių ir snukučio zonos priežiūra kasdieniam patogumui.',
    fullDescription:
      'Tarp pagrindinių kirpimų higieninė procedūra padeda palaikyti švarą aplink akis, letenėlių pagalvėles, pilvą ir kitas jautrias vietas. Tai švelnus ir greitas būdas pasirūpinti augintinio komfortu.',
    isPubliclyListed: false,
    statusLabel: 'Siūloma paslauga (patvirtinimui)',
    coatTypes: ['Mažos ir vidutinės ilgaplaukės veislės', 'Gausiai aplink letenėles augantis kailis'],
    procedureSteps: [
      'Kailio ties akimis ir ausų kraštais sutvarkymas',
      'Pėdučių ir tarpupirščių kailio patrumpinimas',
      'Higieninių zonų švelnus apkirpimas',
    ],
    consultationNote:
      'Tai papildoma siūloma paslauga – dėl jos atlikimo galimybių pasitikslinkite registracijos metu.',
    iconKey: 'heart',
  },
  {
    id: 'nagu-kirpimas',
    number: '07',
    title: 'Nagų kirpimas',
    shortDescription:
      'Atsargus ir ramus nagų patrumpinimas atsižvelgiant į augintinio savijautą.',
    fullDescription:
      'Per ilgi nagai gali trukdyti taisyklingai laikysenai ir sukelti diskomfortą vaikštant. Procedūra atliekama ramiai, parenkant saugų ilgį ir stebint augintinio reakciją.',
    isPubliclyListed: false,
    statusLabel: 'Siūloma paslauga (patvirtinimui)',
    coatTypes: ['Visų veislių ir dydžių šunys'],
    procedureSteps: [
      'Nagų ilgio ir būklės apžiūra',
      'Atsargus patrumpinimas specialiomis žirklutėmis',
      'Trumpa konsultacija dėl tolesnės priežiūros',
    ],
    consultationNote:
      'Tai papildoma siūloma paslauga – prieš atvykstant tik dėl nagų kirpimo, prašome suderinti laiką telefonu.',
    iconKey: 'award',
  },
  {
    id: 'nukailinimas',
    number: '08',
    title: 'Nukailinimas',
    shortDescription:
      'Pavilnės ir negyvo kailio priežiūra, pritaikyta tinkamų veislių ir struktūros šunims.',
    fullDescription:
      'Šėrimosi metu tankų dvigubą kailį turintiems šunims itin naudingas kruopštus negyvos pavilnės šalinimas. Tai palengvina augintinio savijautą ir padeda palaikyti tvarkingą kailio išvaizdą namuose.',
    isPubliclyListed: false,
    statusLabel: 'Siūloma paslauga (patvirtinimui)',
    coatTypes: ['Dvigubą kailį turinčios veislės', 'Gausiai šeriamas tankus kailis'],
    procedureSteps: [
      'Kailio ir odos būklės įvertinimas',
      'Pavilnės atlaisvinimas specialiomis šukomis',
      'Tolygus iššukavimas per visą kūną',
    ],
    consultationNote:
      'Tai papildoma siūloma paslauga – dėl tinkamumo jūsų augintinio kailiui pasitarkite su Monika telefonu.',
    iconKey: 'wind',
  },
];
