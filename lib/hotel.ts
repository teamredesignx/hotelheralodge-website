/* Facts about the hotel. Change them here and every language updates.
 * Only details confirmed by the hotel belong in this file. */
export const SITE_URL = 'https://hotelheralodge.com';
export const BOOKING_URL = 'https://hhl-reservations.vercel.app';
export const FACEBOOK_URL = 'https://www.facebook.com/hotelheralodge';
export const EMAIL = 'hotelheralodge@gmail.com';

export const PHONES = [
  { label: '+977 985-1090217', tel: '+9779851090217' },
  { label: '+977 984-1625002', tel: '+9779841625002' },
  { label: '+977 981-3658578', tel: '+9779813658578' },
];
export const WHATSAPP_URL = 'https://wa.me/9779851090217';

const GEO = { lat: 27.7021354, lng: 85.350273 };
export const GEO_POINT = GEO;
export const MAP_EMBED = `https://www.google.com/maps?q=${GEO.lat},${GEO.lng}&z=17&output=embed`;
export const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${GEO.lat},${GEO.lng}`;
