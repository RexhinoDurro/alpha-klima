/**
 * Brand strip. `logo` stays null until the owner supplies the official logo
 * file (put it in public/brands and set the path). We never redraw a
 * manufacturer's logo; until then the brand name is set in type.
 */
export const brands: { name: string; models: string[]; logo: string | null }[] = [
  { name: "Mitsubishi Electric", models: ["LN", "Kirigamine Zen", "MSZ"], logo: null },
  { name: "Hisense", models: ["Energy Expert"], logo: null },
  { name: "Bruno", models: ["Nebula"], logo: null },
];
