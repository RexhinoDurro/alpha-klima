/**
 * Real Google reviews of Alpha Klima, copied as written (2 Dec 2026).
 * Names are shortened to first name + initial. Do not edit the wording.
 */
export type Review = { name: string; lang: "sq" | "en"; text: string; topic: string };

export const reviews: Review[] = [
  {
    name: "Grejdi A.",
    lang: "sq",
    topic: "Mitsubishi Electric",
    text: "Nje pike shitjeje shume e mire per kondicionerat e Mitsubishit. Bleva nje kondicioner Mitsubishi LN RED dhe kishte cmimin me te lire se pikat e tjera. Punetoret ma bene montimin brenda dites.",
  },
  {
    name: "saviola B.",
    lang: "sq",
    topic: "Pastrim",
    text: "Pata një eksperiencë shumë të mirë me Alpha Klima! I kontaktova për pastrimin e kondicionerit dhe mbeta shumë e kënaqur me shërbimin. Stafi ishte shumë i sjellshëm, korrekt dhe profesional.",
  },
  {
    name: "Ersi P.",
    lang: "en",
    topic: "Support",
    text: "The gentleman assisted us through the phone for a problem we had with our AC and helped us solve it within 2 minutes. Super professional and helpful. 10/10 would recommend.",
  },
  {
    name: "Arlindo M.",
    lang: "sq",
    topic: "Montim",
    text: "Super! Montimi brenda 24h. Cilesi dhe shpejtesi ALPHA KLIMA",
  },
  {
    name: "Alperhan S.",
    lang: "en",
    topic: "Installation",
    text: "They did a great job and worked very carefully and professionally. Everything went smoothly, and we are very happy with the service. Friendly, reliable, and efficient.",
  },
  {
    name: "Anila A.",
    lang: "sq",
    topic: "Dërgesa",
    text: "Porosia me erdhi per 24 ore dhe sherbimi ishte fantastik",
  },
];
