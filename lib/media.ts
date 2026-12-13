/* Photos and videos in public/media. Sizes are in media.json. */
import sizes from './media.json';

export type MediaKey = keyof typeof sizes;

export function photo(key: MediaKey) {
  const [width, height] = sizes[key];
  return { src: `/media/${key}.jpg`, width, height };
}

/* same order as DICT.rooms. The Standard room is a shared hall with no photo yet: null shows a drawing (rooms/standard-hall.svg) */
export const ROOM_PHOTOS: (MediaKey | null)[] = [null, 'rooms/single-red', 'rooms/purple-double', 'rooms/double-fan'];

export type Category = 'rooms' | 'building' | 'dining' | 'around' | 'events';

export const GALLERY: { key: MediaKey; cat: Category }[] = [
  { key: 'building/night-tall', cat: 'building' },
  { key: 'rooms/warm-double', cat: 'rooms' },
  { key: 'events/memento', cat: 'events' },
  { key: 'food/thali-set', cat: 'dining' },
  { key: 'rooms/purple-double', cat: 'rooms' },
  { key: 'view/balcony', cat: 'around' },
  { key: 'events/ceremony-1', cat: 'events' },
  { key: 'dining/reception', cat: 'dining' },
  { key: 'rooms/single-red', cat: 'rooms' },
  { key: 'building/day', cat: 'building' },
  { key: 'rooms/double-fan', cat: 'rooms' },
  { key: 'pickup/van', cat: 'around' },
  { key: 'events/ceremony-2', cat: 'events' },
  { key: 'dining/hall', cat: 'dining' },
  { key: 'building/sign-night', cat: 'building' },
  { key: 'rooms/single-brown', cat: 'rooms' },
  { key: 'food/thali-top', cat: 'dining' },
  { key: 'building/entrance', cat: 'building' },
  { key: 'rooms/single-carpet', cat: 'rooms' },
  { key: 'dining/tables', cat: 'dining' },
  { key: 'building/signboard', cat: 'building' },
  { key: 'rooms/key-101', cat: 'rooms' },
  { key: 'dining/front-door', cat: 'dining' },
];

export const FOOD_SLIDES: MediaKey[] = ['food/thali-set', 'food/lunch', 'food/table', 'food/plates', 'food/thali-top'];

export const VIDEOS = ['room-flower', 'room-fan', 'room-drawers', 'van', 'meals'] as const;
