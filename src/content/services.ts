import type { Locale } from "@/i18n/config";
import type { VideoKey } from "./media";

/**
 * The five services, each with its own page. Facts about Alpha Klima come from
 * their shop window, posts and Google reviews (24h installation, 5-year
 * warranty, multi-split up to 6 rooms, chiller and VRF). General guidance
 * (cleaning intervals, signs of low gas) is written as general advice, not as
 * a promise.
 */
export const serviceSlugs = ["shitje-montim", "pastrim", "gaz-riparim", "multi-split", "biznese"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

type Text = { sq: string; en: string };
type List = { sq: string[]; en: string[] };

export type Service = {
  slug: ServiceSlug;
  title: Text;
  /** Search phrase for the page title and H1. */
  seoTitle: Text;
  short: Text;
  intro: Text;
  photo: string;
  photoAlt: Text;
  gallery: { src: string; alt: Text }[];
  video: VideoKey | null;
  includes: List;
  signs: { title: Text; items: List };
  faqs: { q: Text; a: Text }[];
};

export const services: Service[] = [
  {
    slug: "shitje-montim",
    title: { sq: "Shitje dhe montim", en: "Sale and installation" },
    seoTitle: { sq: "Shitje dhe montim kondicionerësh në Tiranë", en: "Air conditioner sale and installation in Tirana" },
    short: {
      sq: "Zgjidhni kondicionerin në showroom, ne e sjellim dhe e montojmë brenda 24 orësh.",
      en: "Choose the unit in our showroom; we deliver and install it within 24 hours.",
    },
    intro: {
      sq: "Shesim Mitsubishi Electric, Hisense dhe Bruno dhe i montojmë vetë, zakonisht brenda ditës ose brenda 24 orësh nga porosia. Çdo kondicioner që shesim dhe montojmë ka garanci 5 vjet.",
      en: "We sell Mitsubishi Electric, Hisense and Bruno and install them ourselves, usually on the same day or within 24 hours of the order. Every unit we sell and install has a 5-year warranty.",
    },
    photo: "/photos/delivery-mitsubishi-boxes.webp",
    photoAlt: { sq: "Kondicionerë Mitsubishi Electric të sjellë në një apartament para montimit", en: "Mitsubishi Electric units delivered to an apartment before installation" },
    gallery: [
      { src: "/photos/installed-bedroom.webp", alt: { sq: "Kondicioner Mitsubishi Electric i montuar në një dhomë gjumi", en: "A Mitsubishi Electric unit installed in a bedroom" } },
      { src: "/photos/outdoor-unit-mitsubishi.webp", alt: { sq: "Njësi e jashtme Mitsubishi Electric", en: "A Mitsubishi Electric outdoor unit" } },
      { src: "/photos/mitsubishi-white-spot.webp", alt: { sq: "Kondicioner Mitsubishi Electric i bardhë në showroom", en: "A white Mitsubishi Electric unit in the showroom" } },
      { src: "/photos/stock/outdoor-bracket.webp", alt: { sq: "Njësi e jashtme mbi mbajtëse të niveluar (foto ilustruese)", en: "Outdoor unit on a level bracket (illustrative photo)" } },
      { src: "/photos/stock/bedroom-dark-unit.webp", alt: { sq: "Dhomë gjumi me njësi të zezë në mur (foto ilustruese)", en: "Bedroom with a black wall unit (illustrative photo)" } },
      { src: "/photos/stock/bedroom-wood.webp", alt: { sq: "Dhomë gjumi me kondicioner mbi dritare (foto ilustruese)", en: "Bedroom with a unit above the window (illustrative photo)" } },
    ],
    video: null,
    includes: {
      sq: [
        "Këshillim për fuqinë dhe modelin sipas dhomës",
        "Transporti deri te adresa juaj",
        "Montimi i njësisë së brendshme dhe të jashtme",
        "Testimi dhe shpjegimi i telekomandës",
        "Garanci 5 vjet",
      ],
      en: [
        "Advice on power and model for the room",
        "Delivery to your address",
        "Installation of the indoor and outdoor unit",
        "Testing and a walk-through of the remote",
        "5-year warranty",
      ],
    },
    signs: {
      title: { sq: "Çfarë të na tregoni kur kërkoni ofertë", en: "What to tell us when you ask for an offer" },
      items: {
        sq: ["Madhësia e dhomës në m²", "Kati dhe ku do të vendoset njësia e jashtme", "Nëse dhoma merr shumë diell", "Marka ose ngjyra që preferoni"],
        en: ["The room size in m²", "The floor, and where the outdoor unit will go", "Whether the room gets a lot of sun", "The brand or finish you prefer"],
      },
    },
    faqs: [
      { q: { sq: "Sa shpejt e montoni?", en: "How fast do you install?" }, a: { sq: "Zakonisht brenda ditës ose brenda 24 orësh nga porosia, në varësi të modelit dhe adresës.", en: "Usually the same day or within 24 hours of the order, depending on the model and the address." } },
      { q: { sq: "A montoni jashtë Tiranës?", en: "Do you install outside Tirana?" }, a: { sq: "Po, shërbejmë në gjithë Shqipërinë. Na tregoni adresën dhe ju themi datën.", en: "Yes, we work across Albania. Tell us the address and we'll give you the date." } },
      { q: { sq: "Çfarë mbulon garancia?", en: "What does the warranty cover?" }, a: { sq: "Kondicionerët që shesim dhe montojmë kanë garanci 5 vjet. Kushtet e sakta për modelin tuaj jua shpjegojmë kur blini.", en: "Units we sell and install have a 5-year warranty. We explain the exact terms for your model when you buy." } },
    ],
  },
  {
    slug: "pastrim",
    title: { sq: "Pastrim dhe mirëmbajtje", en: "Cleaning and maintenance" },
    seoTitle: { sq: "Pastrim kondicioneri në Tiranë", en: "Air conditioner cleaning in Tirana" },
    short: {
      sq: "Filtra, serpentinë dhe kullim të pastër, që kondicioneri të ftohë më mirë dhe ajri të jetë i pastër.",
      en: "Clean filters, coil and drain, so the unit cools better and the air stays clean.",
    },
    intro: {
      sq: "Një kondicioner i papastër ftoh më dobët, harxhon më shumë energji dhe mund të nxjerrë erë të keqe. Ne e pastrojmë me kujdes dhe e lëmë vendin pastër pas punës.",
      en: "A dirty unit cools less, uses more energy and can start to smell. We clean it carefully and leave the room clean afterwards.",
    },
    photo: "/photos/mitsubishi-white-spot.webp",
    photoAlt: { sq: "Kondicioner i bardhë Mitsubishi Electric në mur", en: "A white Mitsubishi Electric unit on the wall" },
    gallery: [
      { src: "/photos/installed-bedroom.webp", alt: { sq: "Kondicioner i montuar në një dhomë gjumi", en: "A unit installed in a bedroom" } },
      { src: "/photos/mitsubishi-kirigamine-zen.webp", alt: { sq: "Kondicioneri Mitsubishi Electric Kirigamine Zen", en: "Mitsubishi Electric Kirigamine Zen unit" } },
      { src: "/photos/stock/indoor-inverter.webp", alt: { sq: "Njësi e brendshme lart në mur (foto ilustruese)", en: "Indoor unit high on a wall (illustrative photo)" } },
    ],
    video: "cleaning",
    includes: {
      sq: ["Pastrimi i filtrave të ajrit", "Pastrimi i serpentinës së brendshme", "Kontrolli dhe pastrimi i kullimit të ujit", "Pastrimi i njësisë së jashtme", "Kontroll i punës pas pastrimit"],
      en: ["Air filters cleaned", "Indoor coil cleaned", "Water drain checked and cleaned", "Outdoor unit cleaned", "Operation checked after cleaning"],
    },
    signs: {
      title: { sq: "Kur i duhet pastrim kondicionerit", en: "When a unit needs cleaning" },
      items: {
        sq: ["Ajri del me erë të keqe", "Ftoh ose ngroh më dobët se më parë", "Pikon ujë nga njësia e brendshme", "Nuk është pastruar para verës ose dimrit"],
        en: ["The air smells bad", "It cools or heats less than before", "Water drips from the indoor unit", "It wasn't cleaned before summer or winter"],
      },
    },
    faqs: [
      { q: { sq: "Sa shpesh duhet pastruar kondicioneri?", en: "How often should a unit be cleaned?" }, a: { sq: "Si rregull i përgjithshëm, filtrat kontrollohen çdo disa javë kur kondicioneri përdoret shumë, dhe një pastrim i plotë bëhet të paktën një herë në vit, para verës ose dimrit.", en: "As a general rule, filters are checked every few weeks when the unit is used a lot, and a full clean is done at least once a year, before summer or winter." } },
      { q: { sq: "A pastroni kondicionerë që nuk i keni montuar ju?", en: "Do you clean units you didn't install?" }, a: { sq: "Po. Na tregoni markën dhe sa kondicionerë keni.", en: "Yes. Tell us the brand and how many units you have." } },
    ],
  },
  {
    slug: "gaz-riparim",
    title: { sq: "Mbushje me gaz dhe riparim", en: "Gas refill and repair" },
    seoTitle: { sq: "Mbushje kondicioneri me gaz dhe riparim në Tiranë", en: "Air conditioner gas refill and repair in Tirana" },
    short: {
      sq: "Kur kondicioneri nuk ftoh ose nuk ngroh si duhet: diagnostikim, mbushje me gaz dhe riparim.",
      en: "When the unit stops cooling or heating properly: diagnosis, gas refill and repair.",
    },
    intro: {
      sq: "Na telefononi dhe na tregoni çfarë ndodh. Shumë probleme zgjidhen në telefon brenda pak minutash; për të tjerat vjen tekniku, gjen shkakun dhe ju thotë çfarë duhet bërë para se të fillojë.",
      en: "Call us and tell us what is happening. Many problems are solved over the phone in minutes; for the rest a technician comes out, finds the cause and tells you what is needed before starting.",
    },
    photo: "/photos/outdoor-unit-mitsubishi.webp",
    photoAlt: { sq: "Njësi e jashtme Mitsubishi Electric", en: "A Mitsubishi Electric outdoor unit" },
    gallery: [
      { src: "/photos/stock/multimeter.webp", alt: { sq: "Multimetër dhe automate për kontrollin elektrik (foto ilustruese)", en: "Multimeter and breakers for the electrical check (illustrative photo)" } },
      { src: "/photos/stock/outdoor-white-wall.webp", alt: { sq: "Njësi e jashtme në mur të bardhë (foto ilustruese)", en: "Outdoor unit on a white wall (illustrative photo)" } },
      { src: "/photos/stock/indoor-inverter.webp", alt: { sq: "Njësi e brendshme inverter (foto ilustruese)", en: "Inverter indoor unit (illustrative photo)" } },
    ],
    video: "gas",
    includes: {
      sq: ["Diagnostikim i problemit", "Kontroll për rrjedhje gazi", "Mbushje me gaz sipas modelit", "Riparim ose ndërrim i pjesës me defekt", "Testim pas punës"],
      en: ["Diagnosis of the problem", "Check for refrigerant leaks", "Gas refill to the model's specification", "Repair or replacement of the faulty part", "Test after the work"],
    },
    signs: {
      title: { sq: "Shenja që mund të mungojë gazi", en: "Signs the unit may be low on gas" },
      items: {
        sq: ["Ajri del jo aq i ftohtë sa më parë", "Krijohet akull në tubat ose në njësinë e jashtme", "Njësia e jashtme punon pa ndalur", "Kondicioneri ndizet e fiket shpesh"],
        en: ["The air is not as cold as before", "Ice forms on the pipes or the outdoor unit", "The outdoor unit runs without stopping", "The unit keeps switching on and off"],
      },
    },
    faqs: [
      { q: { sq: "A mund të ma zgjidhni problemin në telefon?", en: "Can you fix it over the phone?" }, a: { sq: "Shpesh po: shumë probleme vijnë nga cilësimet ose telekomanda. Nëse jo, vjen tekniku.", en: "Often, yes: many problems come from settings or the remote. If not, a technician comes out." } },
      { q: { sq: "Sa kushton mbushja me gaz?", en: "How much does a gas refill cost?" }, a: { sq: "Varet nga modeli dhe sa gaz duhet. Na telefononi me markën dhe modelin dhe ju japim çmimin.", en: "It depends on the model and how much gas is needed. Call us with the brand and model and we'll give you the price." } },
    ],
  },
  {
    slug: "multi-split",
    title: { sq: "Multi-split", en: "Multi-split" },
    seoTitle: { sq: "Kondicionerë multi-split për apartamente dhe vila", en: "Multi-split air conditioning for apartments and villas" },
    short: {
      sq: "Një njësi e jashtme deri në gjashtë dhoma, me temperaturë të veçantë në secilën.",
      en: "One outdoor unit for up to six rooms, each with its own temperature.",
    },
    intro: {
      sq: "Me një sistem multi-split, një njësi e jashtme lidhet me disa njësi të brendshme. Në fasadë ka më pak aparate, dhe çdo dhomë ka telekomandën dhe temperaturën e vet. E përdorim për apartamente, shtëpi private dhe vila.",
      en: "With a multi-split system one outdoor unit connects to several indoor units. There are fewer units on the façade, and each room has its own remote and temperature. We use it for apartments, private houses and villas.",
    },
    photo: "/photos/installed-bedroom.webp",
    photoAlt: { sq: "Njësi e brendshme e montuar në një dhomë", en: "An indoor unit installed in a room" },
    gallery: [
      { src: "/photos/mitsubishi-ln-red-white.webp", alt: { sq: "Njësi të brendshme LN të kuqe dhe të bardhë", en: "Red and white LN indoor units" } },
      { src: "/photos/stock/outdoor-row.webp", alt: { sq: "Disa njësi të jashtme në rresht (foto ilustruese)", en: "Several outdoor units in a row (illustrative photo)" } },
      { src: "/photos/stock/lounge-black-unit.webp", alt: { sq: "Sallon me njësi të zezë në mur (foto ilustruese)", en: "Living room with a black wall unit (illustrative photo)" } },
    ],
    video: "multisplit",
    includes: {
      sq: ["Plan për vendndodhjen e çdo njësie", "Një njësi e jashtme deri në 6 dhoma", "Montimi i njësive dhe i tubacioneve", "Testimi i çdo dhome veç e veç", "Garanci 5 vjet"],
      en: ["A plan for where each unit goes", "One outdoor unit for up to 6 rooms", "Installation of the units and piping", "Each room tested separately", "5-year warranty"],
    },
    signs: {
      title: { sq: "Multi-split ju përshtatet kur", en: "Multi-split suits you when" },
      items: {
        sq: ["Keni 2 deri në 6 dhoma për të ftohur", "Ka pak vend në ballkon ose fasadë", "Ndërtesa kërkon pak njësi të jashtme", "Doni të njëjtën markë në gjithë shtëpinë"],
        en: ["You have 2 to 6 rooms to cool", "There is little room on the balcony or façade", "The building wants few outdoor units", "You want one brand across the home"],
      },
    },
    faqs: [
      { q: { sq: "A mund të shtoj dhoma më vonë?", en: "Can I add rooms later?" }, a: { sq: "Varet nga njësia e jashtme që zgjidhni. Na tregoni planin tuaj dhe e zgjedhim që të ketë vend për më vonë.", en: "It depends on the outdoor unit you choose. Tell us your plans and we'll pick one with room to grow." } },
      { q: { sq: "A punojnë dhomat me temperatura të ndryshme?", en: "Can rooms run at different temperatures?" }, a: { sq: "Po, çdo njësi e brendshme ka cilësimet e veta.", en: "Yes, each indoor unit has its own settings." } },
    ],
  },
  {
    slug: "biznese",
    title: { sq: "Sisteme për biznese", en: "Systems for business" },
    seoTitle: { sq: "Kondicionim për zyra, dyqane dhe hotele", en: "Air conditioning for offices, shops and hotels" },
    short: {
      sq: "Kondicionerë murale, tokësorë, kollonë dhe kasetë, sisteme chiller dhe VRF.",
      en: "Wall, floor, column and cassette units, chiller and VRF systems.",
    },
    intro: {
      sq: "Për zyra, dyqane, restorante dhe hotele zgjidhim sistemin sipas hapësirës: kasetë në tavan për salla të hapura, kollonë për ambiente të mëdha, ose sisteme VRF dhe chiller kur duhen shumë dhoma në një ndërtesë.",
      en: "For offices, shops, restaurants and hotels we choose the system by the space: ceiling cassettes for open rooms, column units for large areas, or VRF and chiller systems when a building needs many rooms.",
    },
    photo: "/photos/shop-front-dusk.webp",
    photoAlt: { sq: "Dyqani Alpha Klima në Rrugën Karl Gega në mbrëmje", en: "The Alpha Klima shop on Rruga Karl Gega at dusk" },
    gallery: [
      { src: "/photos/shop-window-services.webp", alt: { sq: "Vitrina me listën e sistemeve: murale, tokësore, kollonë, kasetë, chiller, VRF", en: "Shop window listing wall, floor, column, cassette, chiller and VRF systems" } },
      { src: "/photos/stock/office-building.webp", alt: { sq: "Ndërtesë zyrash me njësi të jashtme (foto ilustruese)", en: "Office building with outdoor units (illustrative photo)" } },
      { src: "/photos/stock/office.webp", alt: { sq: "Zyrë me kondicioner në mur (foto ilustruese)", en: "Office with a wall-mounted unit (illustrative photo)" } },
      { src: "/photos/stock/hotel-room.webp", alt: { sq: "Dhomë hoteli me kondicioner (foto ilustruese)", en: "Hotel room with an air conditioner (illustrative photo)" } },
      { src: "/photos/stock/city-building.webp", alt: { sq: "Ndërtesë zyrash me shumë njësi të jashtme (foto ilustruese)", en: "Office block with many outdoor units (illustrative photo)" } },
      { src: "/photos/stock/lounge-black-unit.webp", alt: { sq: "Ambient pritjeje me njësi të zezë (foto ilustruese)", en: "Lounge with a black wall unit (illustrative photo)" } },
    ],
    video: "commercial",
    includes: {
      sq: ["Plan sipas ambientit", "Kondicionerë kasetë, kollonë, tokësorë ose murale", "Sisteme VRF dhe chiller", "Montim dhe testim", "Mirëmbajtje e rregullt"],
      en: ["A plan for the space", "Cassette, column, floor or wall units", "VRF and chiller systems", "Installation and testing", "Regular maintenance"],
    },
    signs: {
      title: { sq: "Për kë punojmë", en: "Who we work for" },
      items: { sq: ["Zyra", "Dyqane", "Hotele", "Vila dhe shtëpi të mëdha"], en: ["Offices", "Shops", "Hotels", "Villas and large homes"] },
    },
    faqs: [
      { q: { sq: "Çfarë është një sistem VRF?", en: "What is a VRF system?" }, a: { sq: "Një sistem ku disa njësi të jashtme dhe shumë njësi të brendshme kontrollohen bashkë, i përshtatshëm për ndërtesa me shumë dhoma si hotelet dhe zyrat.", en: "A system where outdoor units serve many indoor units controlled together, suited to buildings with many rooms such as hotels and offices." } },
      { q: { sq: "Si fillojmë?", en: "How do we start?" }, a: { sq: "Na telefononi me madhësinë dhe llojin e ambientit, dhe ju tregojmë cili sistem i përshtatet dhe hapat e radhës.", en: "Call us with the size and type of the space, and we'll tell you which system fits and the next steps." } },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function t(text: Text, locale: Locale) {
  return text[locale];
}
