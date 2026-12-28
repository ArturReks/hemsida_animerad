// The site's images, stored in the repository and bundled by Vite.
import g0t from "./gallery/grafisk_design-1-jpg-thumb.webp";
import g0f from "./gallery/grafisk_design-1-jpg-full.webp";
import g1t from "./gallery/photos-photo1-jpg-thumb.webp";
import g1f from "./gallery/photos-photo1-jpg-full.webp";
import g2t from "./gallery/grafisk_design-2-jpg-thumb.webp";
import g2f from "./gallery/grafisk_design-2-jpg-full.webp";
import g3t from "./gallery/photos-photo2-jpg-thumb.webp";
import g3f from "./gallery/photos-photo2-jpg-full.webp";
import g4t from "./gallery/grafisk_design-3-jpg-thumb.webp";
import g4f from "./gallery/grafisk_design-3-jpg-full.webp";
import g5t from "./gallery/photos-photo3-jpg-thumb.webp";
import g5f from "./gallery/photos-photo3-jpg-full.webp";
import g6t from "./gallery/grafisk_design-4-png-thumb.webp";
import g6f from "./gallery/grafisk_design-4-png-full.webp";
import g7t from "./gallery/photos-photo4-jpg-thumb.webp";
import g7f from "./gallery/photos-photo4-jpg-full.webp";
import g8t from "./gallery/grafisk_design-5-jpg-thumb.webp";
import g8f from "./gallery/grafisk_design-5-jpg-full.webp";
import g9t from "./gallery/photos-photo5-jpg-thumb.webp";
import g9f from "./gallery/photos-photo5-jpg-full.webp";
import g10t from "./gallery/grafisk_design-6-jpg-thumb.webp";
import g10f from "./gallery/grafisk_design-6-jpg-full.webp";
import g11t from "./gallery/photos-photo6-jpg-thumb.webp";
import g11f from "./gallery/photos-photo6-jpg-full.webp";
import g12t from "./gallery/grafisk_design-1-png-thumb.webp";
import g12f from "./gallery/grafisk_design-1-png-full.webp";
import g13t from "./gallery/photos-photo7-jpg-thumb.webp";
import g13f from "./gallery/photos-photo7-jpg-full.webp";
import g14t from "./gallery/grafisk_design-2-png-thumb.webp";
import g14f from "./gallery/grafisk_design-2-png-full.webp";
import g15t from "./gallery/photos-photo8-jpg-thumb.webp";
import g15f from "./gallery/photos-photo8-jpg-full.webp";
import g16t from "./gallery/grafisk_design-3-png-thumb.webp";
import g16f from "./gallery/grafisk_design-3-png-full.webp";
import g17t from "./gallery/photos-photo9-jpg-thumb.webp";
import g17f from "./gallery/photos-photo9-jpg-full.webp";
import g18t from "./gallery/photos-photo10-jpg-thumb.webp";
import g18f from "./gallery/photos-photo10-jpg-full.webp";
import g19t from "./gallery/photos-photo11-jpg-thumb.webp";
import g19f from "./gallery/photos-photo11-jpg-full.webp";
import g20t from "./gallery/grafisk_design-7-jpg-thumb.webp";
import g20f from "./gallery/grafisk_design-7-jpg-full.webp";
import m1 from "./mecenat/slide1.webp";
import m2 from "./mecenat/slide2.webp";
import m3 from "./mecenat/slide3.webp";
import m4 from "./mecenat/slide4.webp";
import m5 from "./mecenat/slide5.webp";
import m6 from "./mecenat/slide6.webp";
import m7 from "./mecenat/slide7.webp";
import m8 from "./mecenat/slide8.webp";
import b1 from "./bag/bag1.jpg";
import b2 from "./bag/bag2.jpg";
import b3 from "./bag/bag3.jpg";
import b4 from "./bag/bag4.jpg";
import b5 from "./bag/bag5.jpg";
import b6 from "./bag/bag6.jpg";
import b7 from "./bag/bag7.jpg";
import k0 from "./kand/bild-1.webp";
import k0f from "./kand/bild-1-full.webp";
import k1 from "./kand/bild-2.webp";
import k1f from "./kand/bild-2-full.webp";
import k2 from "./kand/bild-3.webp";
import k2f from "./kand/bild-3-full.webp";
import k3 from "./kand/poster.webp";
import k3f from "./kand/poster-full.webp";
import portraitCutout from "./portrait/artur-cutout.webp";
import portraitFull from "./portrait/artur-portrait.webp";
import portraitSmall from "./portrait/artur-portrait-1100.webp";
import kettle from "./misc/kettle.webp";
import poster from "./misc/poster.webp";
import posterFull from "./misc/poster-full.webp";
import speaker from "./misc/speaker.jpg";

export type GalleryCategory = "foto" | "grafisk";
export type GalleryImage = {
  thumb: string;
  full: string;
  width: number;
  height: number;
  category: GalleryCategory;
};

export const galleryImages: GalleryImage[] = [
  { thumb: g0t, full: g0f, width: 880, height: 1100, category: "grafisk" },
  { thumb: g1t, full: g1f, width: 1100, height: 734, category: "foto" },
  { thumb: g2t, full: g2f, width: 880, height: 1100, category: "grafisk" },
  { thumb: g3t, full: g3f, width: 1100, height: 784, category: "foto" },
  { thumb: g4t, full: g4f, width: 880, height: 1100, category: "grafisk" },
  { thumb: g5t, full: g5f, width: 1100, height: 734, category: "foto" },
  { thumb: g6t, full: g6f, width: 880, height: 1100, category: "grafisk" },
  { thumb: g7t, full: g7f, width: 1100, height: 734, category: "foto" },
  { thumb: g8t, full: g8f, width: 880, height: 1100, category: "grafisk" },
  { thumb: g9t, full: g9f, width: 1100, height: 734, category: "foto" },
  { thumb: g10t, full: g10f, width: 880, height: 1100, category: "grafisk" },
  { thumb: g11t, full: g11f, width: 1100, height: 734, category: "foto" },
  { thumb: g12t, full: g12f, width: 880, height: 1100, category: "grafisk" },
  { thumb: g13t, full: g13f, width: 1100, height: 734, category: "foto" },
  { thumb: g14t, full: g14f, width: 880, height: 1100, category: "grafisk" },
  { thumb: g15t, full: g15f, width: 734, height: 1100, category: "foto" },
  { thumb: g16t, full: g16f, width: 880, height: 1100, category: "grafisk" },
  { thumb: g17t, full: g17f, width: 1100, height: 734, category: "foto" },
  { thumb: g18t, full: g18f, width: 1100, height: 734, category: "foto" },
  { thumb: g19t, full: g19f, width: 1100, height: 734, category: "foto" },
  { thumb: g20t, full: g20f, width: 880, height: 1100, category: "grafisk" },
];

export const mecenatSlides: string[] = [m1, m2, m3, m4, m5, m6, m7, m8];
export const bagSlides: string[] = [b1, b2, b3, b4, b5, b6, b7];
export const kandImages: { src: string; full: string }[] = [
  { src: k0, full: k0f },
  { src: k1, full: k1f },
  { src: k2, full: k2f },
  { src: k3, full: k3f },
];
/** Artur's own portrait: the cut-out figure for the cover, and the full photograph. */
export const portrait = {
  cutout: portraitCutout,
  cutoutWidth: 887,
  cutoutHeight: 1102,
  full: portraitFull,
  small: portraitSmall,
};
export const media = {
  kettle: kettle,
  poster: poster,
  posterFull: posterFull,
  speaker: speaker,
};

/** Pieces from the Photo & Design archive used on the home page. */
export const teaserImages: GalleryImage[] = [0, 7, 10, 15, 2, 3, 8, 11, 16]
  .map((i) => galleryImages[i])
  .filter((g): g is GalleryImage => g !== undefined);
