export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-registracija',
    question: 'Kaip užregistruoti šunį kirpimui?',
    answer:
      'Patogiausias būdas susitarti dėl vizito – paskambinti telefonu +370 686 21740 darbo laiku (I–V 09:00–18:00, VI 09:00–14:00). Taip pat galite užpildyti užklausos formą svetainėje, nusikopijuoti parengtą santrauką ir ją persiųsti el. paštu arba aptarti skambučio metu.',
  },
  {
    id: 'faq-kaina',
    question: 'Kiek kainuoja šuns kirpimas?',
    answer:
      'Galutinė kaina nėra fiksuota vienam modeliui – ji priklauso nuo šuns dydžio, veislės, kailio būklės (pvz., ar yra sąvėlų) ir pasirinktos paslaugos. Preliminarią kainą visada mielai aptariame telefonu prieš vizitą.',
  },
  {
    id: 'faq-trukme',
    question: 'Kiek laiko trunka procedūra?',
    answer:
      'Procedūros trukmė priklauso nuo šuns dydžio, kailio tankumo, augintinio ramumo ir atliekamos priežiūros apimties. Stengiamės dirbti neskubant ir atsižvelgti į šuns savijautą. Tikslesnį orientacinį laiką pasakome derinant vizitą.',
  },
  {
    id: 'faq-daznumas',
    question: 'Kaip dažnai reikėtų kirpti šunį?',
    answer:
      'Tai priklauso nuo kailio tipo ir norimo ilgio. Nuolat augančio kailio veislėms (pavyzdžiui, pudeliams ar bišonams) priežiūra dažniausiai reikalinga reguliariau, o trumpaplaukiams šunims dažniau užtenka kailio švaros ir pagrindinės priežiūros. Grafikas visada aptariamas individualiai.',
  },
  {
    id: 'faq-veisles',
    question: 'Ar kerpate skirtingų veislių šunis?',
    answer:
      'Taip, „Monikos šunų kirpykloje“ prižiūrime įvairių veislių ir dydžių šunis. Prieš registraciją tiesiog pasakykite savo augintinio veislę ir kailio ypatumus, kad galėtume pasiruošti vizitui.',
  },
  {
    id: 'faq-parodos',
    question: 'Ar ruošiate šunis parodoms?',
    answer:
      'Taip, kailio paruošimas šunų parodoms yra viena iš pagrindinių mūsų teikiamų paslaugų. Rekomenduojame susisiekti iš anksto, kad kartu įvertintume kailio būklę ir suplanuotume priežiūros eigą iki parodos dienos.',
  },
  {
    id: 'faq-pirmas-vizitas',
    question: 'Kaip paruošti šunį pirmam vizitui?',
    answer:
      'Prieš atvykdami ramiai pasivaikščiokite su šunimi, kad jis būtų išsikrovęs ir atlikęs gamtinius reikalus. Jei augintinis turi jautrių vietų, baimių ar specialių poreikių, būtinai pasakykite apie tai iš anksto. Taip pat galite atsinešti mėgstamų skanėstų.',
  },
  {
    id: 'faq-vieta',
    question: 'Kur yra kirpykla?',
    answer:
      '„Monikos šunų kirpykla“ įsikūrusi Kaune, adresu J. Vienožinskio g. 59 / Baltų pr. 16 (pašto kodas 48469). Prieš pirmąjį vizitą galite paskambinti – mielai patikslinsime patogiausią privažiavimą ir įėjimą.',
  },
];
