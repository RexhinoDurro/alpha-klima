/**
 * What Alpha Klima sells, shown with their own showroom photos. Model facts
 * come from the manufacturers (Mitsubishi Electric LN colours, Hisense Energy
 * Expert label in the shop photo). No prices or capacities are invented.
 */
type Text = { sq: string; en: string };

export type Product = {
  id: string;
  brand: "Mitsubishi Electric" | "Hisense" | "Bruno";
  name: string;
  text: Text;
  photos: { src: string; alt: Text }[];
};

export const products: Product[] = [
  {
    id: "ln",
    brand: "Mitsubishi Electric",
    name: "LN",
    text: {
      sq: "Seria me panel të sheshtë dhe sipërfaqe të krehur. Prodhohet në të kuq rubin, të bardhë perlë dhe të zezë oniks.",
      en: "The flat-panel series with a brushed finish. Made in ruby red, pearl white and onyx black.",
    },
    photos: [
      { src: "/photos/mitsubishi-ln-red-white.webp", alt: { sq: "LN e kuqe dhe e bardhë në showroom", en: "Red and white LN units in the showroom" } },
      { src: "/photos/mitsubishi-detail-red.webp", alt: { sq: "Detaj i LN të kuqe rubin", en: "Detail of a ruby red LN" } },
      { src: "/photos/mitsubishi-red-texture.webp", alt: { sq: "Sipërfaqja e krehur e LN të kuqe", en: "The brushed surface of the red LN" } },
    ],
  },
  {
    id: "zen",
    brand: "Mitsubishi Electric",
    name: "Kirigamine Zen",
    text: {
      sq: "Linjë e hollë dhe e drejtë, e menduar të përzihet me murin.",
      en: "A slim, straight line designed to blend with the wall.",
    },
    photos: [{ src: "/photos/mitsubishi-kirigamine-zen.webp", alt: { sq: "Mitsubishi Electric Kirigamine Zen", en: "Mitsubishi Electric Kirigamine Zen" } }],
  },
  {
    id: "msz",
    brand: "Mitsubishi Electric",
    name: "MSZ",
    text: {
      sq: "Kondicionerë murale të bardhë për çdo ditë, për dhoma gjumi, ndenjeje dhe zyra.",
      en: "Everyday white wall units for bedrooms, living rooms and offices.",
    },
    photos: [
      { src: "/photos/mitsubishi-showroom-track.webp", alt: { sq: "Kondicioner Mitsubishi Electric i bardhë nën dritat e showroom-it", en: "A white Mitsubishi Electric unit under the showroom lights" } },
      { src: "/photos/mitsubishi-detail-white.webp", alt: { sq: "Detaj i një kondicioneri të bardhë Mitsubishi Electric", en: "Detail of a white Mitsubishi Electric unit" } },
    ],
  },
  {
    id: "energy-expert",
    brand: "Hisense",
    name: "Energy Expert",
    text: {
      sq: "Klasa energjetike A+++/A++, me ekran për konsumin e energjisë.",
      en: "Energy class A+++/A++, with an energy-use display.",
    },
    photos: [
      { src: "/photos/hisense-energy-expert.webp", alt: { sq: "Hisense Energy Expert në showroom", en: "Hisense Energy Expert in the showroom" } },
      { src: "/photos/hisense-showroom.webp", alt: { sq: "Dy kondicionerë Hisense në mur", en: "Two Hisense units on the wall" } },
    ],
  },
  {
    id: "nebula",
    brand: "Bruno",
    name: "Nebula",
    text: {
      sq: "Kondicionerë inverter, zgjedhje e mirë kur buxheti ka rëndësi.",
      en: "Inverter units, a good choice when the budget matters.",
    },
    photos: [],
  },
];

/** Unit types they install (listed on their shop window). Short, general definitions. */
export const unitTypes: { name: Text; text: Text; for: Text }[] = [
  { name: { sq: "Murale", en: "Wall-mounted" }, text: { sq: "Njësia klasike në mur, e përshtatshme për çdo dhomë.", en: "The classic unit on the wall, right for most rooms." }, for: { sq: "Shtëpi, zyra", en: "Homes, offices" } },
  { name: { sq: "Tokësore", en: "Floor-standing" }, text: { sq: "Vendoset poshtë, nën dritare ose ku muri lart nuk lejon.", en: "Sits low, under a window or where the wall above is not free." }, for: { sq: "Shtëpi, dyqane", en: "Homes, shops" } },
  { name: { sq: "Kollonë", en: "Column" }, text: { sq: "Njësi e gjatë për ambiente të mëdha dhe të hapura.", en: "A tall unit for large, open spaces." }, for: { sq: "Salla, dyqane", en: "Halls, shops" } },
  { name: { sq: "Kasetë", en: "Cassette" }, text: { sq: "Futet në tavan dhe e shpërndan ajrin në katër drejtime.", en: "Fits into the ceiling and spreads air in four directions." }, for: { sq: "Zyra, restorante", en: "Offices, restaurants" } },
  { name: { sq: "Chiller", en: "Chiller" }, text: { sq: "Sistem me ujë të ftohur për ndërtesa të mëdha.", en: "A chilled-water system for large buildings." }, for: { sq: "Ndërtesa", en: "Buildings" } },
  { name: { sq: "VRF", en: "VRF" }, text: { sq: "Shumë njësi të brendshme të kontrolluara bashkë, për ndërtesa me shumë dhoma.", en: "Many indoor units controlled together, for buildings with many rooms." }, for: { sq: "Hotele, zyra", en: "Hotels, offices" } },
];

/**
 * Rough sizing guide. A common rule of thumb, not a calculation: sun, height,
 * insulation and windows change it, so the final choice is confirmed with us.
 */
export const sizing: { area: string; btu: string }[] = [
  { area: "≈ 10–20 m²", btu: "9.000 BTU" },
  { area: "≈ 20–30 m²", btu: "12.000 BTU" },
  { area: "≈ 30–45 m²", btu: "18.000 BTU" },
  { area: "≈ 45–60 m²", btu: "24.000 BTU" },
];
