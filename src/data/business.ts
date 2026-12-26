export interface OpeningHourRow {
  days: string;
  shortDays: string;
  hours: string;
  isClosed?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

/**
 * Centrinis įmonės informacijos failas.
 * Čia galima patogiai redaguoti adresą, telefoną, el. paštą, darbo laiką ar nuorodas.
 */
export const BUSINESS_INFO = {
  name: 'Monikos šunų kirpykla',
  wordmarkTop: 'MONIKOS',
  wordmarkBottom: 'ŠUNŲ KIRPYKLA',
  tagline: 'Šunų grožio studija · Kaunas',
  city: 'Kaunas',
  country: 'Lietuva',
  // Viešame įraše nurodytos dvi gatvės – patogiai redaguojamas laukas
  address: {
    streetLine: 'J. Vienožinskio g. 59 / Baltų pr. 16',
    streetNote: 'Viešame sąraše nurodyti abu gretimi adresų orientyrai. Prieš pirmą vizitą rekomenduojame pasitikslinti įėjimą telefonu.',
    city: 'Kaunas',
    postalCode: '48469',
    fullAddress: 'J. Vienožinskio g. 59 / Baltų pr. 16, Kaunas, 48469',
  },
  phone: '+370 686 21740',
  phoneHref: 'tel:+37068621740',
  email: 'whippets_romantika@yahoo.com',
  emailHref: 'mailto:whippets_romantika@yahoo.com',
  openingHours: [
    { days: 'Pirmadienis – Penktadienis', shortDays: 'I–V', hours: '09:00–18:00' },
    { days: 'Šeštadienis', shortDays: 'VI', hours: '09:00–14:00' },
    { days: 'Sekmadienis', shortDays: 'VII', hours: 'Nedirbame', isClosed: true },
  ] as OpeningHourRow[],
  maps: {
    searchQuery: 'Monikos šunų kirpykla Kaunas',
    reviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=Monikos%20%C5%A1un%C5%B3%20kirpykla%20Kaunas',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=J.%20Vieno%C5%BEinskio%20g.%2059%2C%20Kaunas%2048469',
    placeUrl:
      'https://www.google.com/maps/search/?api=1&query=J.%20Vieno%C5%BEinskio%20g.%2059%20Balt%C5%B3%20pr.%2016%20Kaunas%2048469',
  },
  navigation: [
    { label: 'Pradžia', href: '#pradzia' },
    { label: 'Paslaugos', href: '#paslaugos' },
    { label: 'Apie mus', href: '#apie' },
    { label: 'Galerija', href: '#galerija' },
    { label: 'DUK', href: '#duk' },
    { label: 'Kontaktai', href: '#kontaktai' },
  ] as NavItem[],
} as const;
