// Pointers to the site's images and video on the Lovable CDN.
import g0t from "./gallery/grafisk_design-1-jpg-thumb.webp.asset.json";
import g0f from "./gallery/grafisk_design-1-jpg-full.webp.asset.json";
import g1t from "./gallery/photos-photo1-jpg-thumb.webp.asset.json";
import g1f from "./gallery/photos-photo1-jpg-full.webp.asset.json";
import g2t from "./gallery/grafisk_design-2-jpg-thumb.webp.asset.json";
import g2f from "./gallery/grafisk_design-2-jpg-full.webp.asset.json";
import g3t from "./gallery/photos-photo2-jpg-thumb.webp.asset.json";
import g3f from "./gallery/photos-photo2-jpg-full.webp.asset.json";
import g4t from "./gallery/grafisk_design-3-jpg-thumb.webp.asset.json";
import g4f from "./gallery/grafisk_design-3-jpg-full.webp.asset.json";
import g5t from "./gallery/photos-photo3-jpg-thumb.webp.asset.json";
import g5f from "./gallery/photos-photo3-jpg-full.webp.asset.json";
import g6t from "./gallery/grafisk_design-4-png-thumb.webp.asset.json";
import g6f from "./gallery/grafisk_design-4-png-full.webp.asset.json";
import g7t from "./gallery/photos-photo4-jpg-thumb.webp.asset.json";
import g7f from "./gallery/photos-photo4-jpg-full.webp.asset.json";
import g8t from "./gallery/grafisk_design-5-jpg-thumb.webp.asset.json";
import g8f from "./gallery/grafisk_design-5-jpg-full.webp.asset.json";
import g9t from "./gallery/photos-photo5-jpg-thumb.webp.asset.json";
import g9f from "./gallery/photos-photo5-jpg-full.webp.asset.json";
import g10t from "./gallery/grafisk_design-6-jpg-thumb.webp.asset.json";
import g10f from "./gallery/grafisk_design-6-jpg-full.webp.asset.json";
import g11t from "./gallery/photos-photo6-jpg-thumb.webp.asset.json";
import g11f from "./gallery/photos-photo6-jpg-full.webp.asset.json";
import g12t from "./gallery/grafisk_design-1-png-thumb.webp.asset.json";
import g12f from "./gallery/grafisk_design-1-png-full.webp.asset.json";
import g13t from "./gallery/photos-photo7-jpg-thumb.webp.asset.json";
import g13f from "./gallery/photos-photo7-jpg-full.webp.asset.json";
import g14t from "./gallery/grafisk_design-2-png-thumb.webp.asset.json";
import g14f from "./gallery/grafisk_design-2-png-full.webp.asset.json";
import g15t from "./gallery/photos-photo8-jpg-thumb.webp.asset.json";
import g15f from "./gallery/photos-photo8-jpg-full.webp.asset.json";
import g16t from "./gallery/grafisk_design-3-png-thumb.webp.asset.json";
import g16f from "./gallery/grafisk_design-3-png-full.webp.asset.json";
import g17t from "./gallery/photos-photo9-jpg-thumb.webp.asset.json";
import g17f from "./gallery/photos-photo9-jpg-full.webp.asset.json";
import g18t from "./gallery/photos-photo10-jpg-thumb.webp.asset.json";
import g18f from "./gallery/photos-photo10-jpg-full.webp.asset.json";
import g19t from "./gallery/photos-photo11-jpg-thumb.webp.asset.json";
import g19f from "./gallery/photos-photo11-jpg-full.webp.asset.json";
import g20t from "./gallery/grafisk_design-7-jpg-thumb.webp.asset.json";
import g20f from "./gallery/grafisk_design-7-jpg-full.webp.asset.json";
import m1 from "./mecenat/slide1.webp.asset.json";
import m2 from "./mecenat/slide2.webp.asset.json";
import m3 from "./mecenat/slide3.webp.asset.json";
import m4 from "./mecenat/slide4.webp.asset.json";
import m5 from "./mecenat/slide5.webp.asset.json";
import m6 from "./mecenat/slide6.webp.asset.json";
import m7 from "./mecenat/slide7.webp.asset.json";
import m8 from "./mecenat/slide8.webp.asset.json";
import b1 from "./bag/bag1.jpg.asset.json";
import b2 from "./bag/bag2.jpg.asset.json";
import b3 from "./bag/bag3.jpg.asset.json";
import b4 from "./bag/bag4.jpg.asset.json";
import b5 from "./bag/bag5.jpg.asset.json";
import b6 from "./bag/bag6.jpg.asset.json";
import b7 from "./bag/bag7.jpg.asset.json";
import k0 from "./kand/bild-1.webp.asset.json";
import k0f from "./kand/bild-1-full.webp.asset.json";
import k1 from "./kand/bild-2.webp.asset.json";
import k1f from "./kand/bild-2-full.webp.asset.json";
import k2 from "./kand/bild-3.webp.asset.json";
import k2f from "./kand/bild-3-full.webp.asset.json";
import k3 from "./kand/poster.webp.asset.json";
import k3f from "./kand/poster-full.webp.asset.json";
import portraitCutout from "./portrait/artur-cutout.webp.asset.json";
import portraitFull from "./portrait/artur-portrait.webp.asset.json";
import portraitSmall from "./portrait/artur-portrait-1100.webp.asset.json";
import kettle from "./misc/kettle.webp.asset.json";
import poster from "./misc/poster.webp.asset.json";
import posterFull from "./misc/poster-full.webp.asset.json";
import speaker from "./misc/speaker.jpg.asset.json";

export type GalleryCategory = "foto" | "grafisk";
export type GalleryImage = {
  thumb: string;
  full: string;
  width: number;
  height: number;
  category: GalleryCategory;
};

export const galleryImages: GalleryImage[] = [
  { thumb: g0t.url, full: g0f.url, width: 880, height: 1100, category: "grafisk" },
  { thumb: g1t.url, full: g1f.url, width: 1100, height: 734, category: "foto" },
  { thumb: g2t.url, full: g2f.url, width: 880, height: 1100, category: "grafisk" },
  { thumb: g3t.url, full: g3f.url, width: 1100, height: 784, category: "foto" },
  { thumb: g4t.url, full: g4f.url, width: 880, height: 1100, category: "grafisk" },
  { thumb: g5t.url, full: g5f.url, width: 1100, height: 734, category: "foto" },
  { thumb: g6t.url, full: g6f.url, width: 880, height: 1100, category: "grafisk" },
  { thumb: g7t.url, full: g7f.url, width: 1100, height: 734, category: "foto" },
  { thumb: g8t.url, full: g8f.url, width: 880, height: 1100, category: "grafisk" },
  { thumb: g9t.url, full: g9f.url, width: 1100, height: 734, category: "foto" },
  { thumb: g10t.url, full: g10f.url, width: 880, height: 1100, category: "grafisk" },
  { thumb: g11t.url, full: g11f.url, width: 1100, height: 734, category: "foto" },
  { thumb: g12t.url, full: g12f.url, width: 880, height: 1100, category: "grafisk" },
  { thumb: g13t.url, full: g13f.url, width: 1100, height: 734, category: "foto" },
  { thumb: g14t.url, full: g14f.url, width: 880, height: 1100, category: "grafisk" },
  { thumb: g15t.url, full: g15f.url, width: 734, height: 1100, category: "foto" },
  { thumb: g16t.url, full: g16f.url, width: 880, height: 1100, category: "grafisk" },
  { thumb: g17t.url, full: g17f.url, width: 1100, height: 734, category: "foto" },
  { thumb: g18t.url, full: g18f.url, width: 1100, height: 734, category: "foto" },
  { thumb: g19t.url, full: g19f.url, width: 1100, height: 734, category: "foto" },
  { thumb: g20t.url, full: g20f.url, width: 880, height: 1100, category: "grafisk" },
];

export const mecenatSlides: string[] = [m1.url, m2.url, m3.url, m4.url, m5.url, m6.url, m7.url, m8.url];
export const bagSlides: string[] = [b1.url, b2.url, b3.url, b4.url, b5.url, b6.url, b7.url];
export const kandImages: { src: string; full: string; cap: string }[] = [
  { src: k0.url, full: k0f.url, cap: "Image 1" },
  { src: k1.url, full: k1f.url, cap: "Image 2" },
  { src: k2.url, full: k2f.url, cap: "Image 3" },
  { src: k3.url, full: k3f.url, cap: "A1 Poster" },
];
/** Artur's own portrait: the cut-out figure for the cover, and the full photograph. */
export const portrait = {
  cutout: portraitCutout.url,
  cutoutWidth: 887,
  cutoutHeight: 1102,
  full: portraitFull.url,
  small: portraitSmall.url,
};
export const media = {
  kettle: kettle.url,
  poster: poster.url,
  posterFull: posterFull.url,
  speaker: speaker.url,
};

/** Pieces from the Photo & Design archive used on the home page. */
export const teaserImages: GalleryImage[] = [0, 7, 10, 15, 2, 3, 8, 11, 16]
  .map((i) => galleryImages[i])
  .filter((g): g is GalleryImage => g !== undefined);
