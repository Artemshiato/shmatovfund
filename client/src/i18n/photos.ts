import type { PhotoId } from "./types";

/**
 * Brief photo numbers. `null` = photograph not supplied: a quiet numbered
 * frame with its caption is shown instead. Never substitute another image.
 */
export const PHOTOS: Record<PhotoId, string | null> = {
  p02: "/photos/photo-02.webp", // 2  Marina Shmatova, portrait
  p03: "/photos/photo-03.webp", // 3  Artem Shmatov
  p04: "/photos/photo-04.webp", // 4  Elena Shmatova
  p05: "/photos/photo-05.webp", // 5  Anita Shmatova
  p06: "/photos/photo-06.webp", // 6  Hospital, Quelimane, 2020
  p07: "/photos/photo-07.webp", // 7  Mungassa School before rehabilitation (also Photo 1, opening)
  p08: "/photos/photo-08.webp", // 8  Mungassa School, first stone
  p09: "/photos/photo-09.webp", // 9  Mungassa School after rehabilitation
  p10: "/photos/photo-10.webp", // 10 Plaque, NIA SAFI ESCOLA
  p11: "/photos/photo-11.webp", // 11 Vila Massane house, delivery of the keys
  p12: "/photos/photo-12.webp", // 12 Diário de Moçambique, Mungassa School
  p13: null, // 13 Diário de Moçambique, Vila Massane house
  p14: "/photos/photo-14.webp", // 14 Book One cover
  p15: "/photos/photo-15.webp", // 15 Book Two cover
  p16: "/photos/photo-16.webp", // 16 Book Three cover
  p17: "/photos/photo-17.webp", // 17 Book Four cover
  p18: null, // 18 Book Five cover
  p19: "/photos/photo-19.webp", // 19 Logo
  library: "/photos/library-colouring.webp", // Colouring book, Beira
};

/** Printed number shown inside a quiet frame when a photograph is missing. */
export const PHOTO_NUMBERS: Partial<Record<PhotoId, string>> = {
  p13: "13",
  p18: "18",
};
