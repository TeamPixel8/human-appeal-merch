/* ============================================================
   HUMAN APPEAL SHOP — launch collection data
   [SHOPIFY: this entire file is a stand-in for Shopify product
   objects. In the Dawn build, collection grids render from
   {{ collection.products }} and PDPs from {{ product }} — this
   data maps 1:1 to product metafields (story, arabic, impact).]
   ============================================================ */

const COUNTRIES = {
  pakistan: {
    name: "Pakistan",
    arabic: "پاکستان",
    accent: "var(--c-pakistan)",
    line: "Mountains, minarets, and the roads between them.",
    palette: ["#14532D", "#F6F2E9", "#B98A2E", "#1E3A5F"],
    impact: {
      lead: "Every Pakistan piece supports flood recovery and clean-water programmes in Sindh and Balochistan.",
      stats: [
        { n: "1,200+", l: "families given safe drinking water" },
        { n: "14", l: "water wells restored this year" },
        { n: "3", l: "school rebuilds in progress" },
      ],
    },
  },
  lebanon: {
    name: "Lebanon",
    arabic: "لبنان",
    accent: "var(--c-lebanon)",
    line: "The cedar stands. The coast remembers.",
    palette: ["#2F4A32", "#7F1D1D", "#F6F2E9", "#C9A97C"],
    impact: {
      lead: "Every Lebanon piece supports food security and family relief programmes in Beirut and the Bekaa Valley.",
      stats: [
        { n: "8,500", l: "hot meals served last winter" },
        { n: "640", l: "family food parcels delivered monthly" },
        { n: "2", l: "community kitchens kept running" },
      ],
    },
  },
  palestine: {
    name: "Palestine",
    arabic: "فلسطين",
    accent: "var(--c-palestine)",
    line: "Every stitch a memory. Every thread a return.",
    palette: ["#1B1712", "#7F1D1D", "#414D25", "#F6F2E9"],
    impact: {
      lead: "Every Palestine piece supports emergency medical aid and orphan sponsorship in Gaza and the West Bank.",
      stats: [
        { n: "3,000+", l: "emergency medical kits delivered" },
        { n: "420", l: "orphans in continuous sponsorship" },
        { n: "6", l: "field clinics supplied each month" },
      ],
    },
  },
  sudan: {
    name: "Sudan",
    arabic: "السودان",
    accent: "var(--c-sudan)",
    line: "Older than the pyramids they forgot to mention.",
    palette: ["#E9E1CE", "#B98A2E", "#1B1712", "#96502F"],
    impact: {
      lead: "Every Sudan piece supports displaced families with shelter, food, and medical care along the Nile corridor.",
      stats: [
        { n: "2,100", l: "displaced families sheltered" },
        { n: "17", l: "tonnes of food aid distributed" },
        { n: "4", l: "mobile clinics on the road" },
      ],
    },
  },
};

const PRODUCTS = [
  {
    handle: "made-of-mountains-hoodie",
    title: "Made of Mountains",
    type: "Heavyweight Hoodie",
    country: "pakistan",
    price: 128,
    rating: 4.9,
    reviews: 87,
    tag: "Best Seller",
    arabic: "من الجبال",
    arabicMeaning: "“From the mountains”",
    story:
      "K2 and the Hunza valley drawn in a single unbroken line across the back — because the mountains were never separate peaks, only one long horizon. Urdu calligraphy at the chest, small enough to be a secret. The coordinates of home run down the sleeve.",
    details: [
      "480gsm heavyweight organic cotton fleece",
      "Embroidered Urdu chest hit · tonal stitch",
      "K2 / Hunza line-art back print",
      "City coordinates printed on left sleeve",
      "Relaxed fit — size down for a closer cut",
    ],
    phLabel: "PRODUCT — Made of Mountains hoodie · flat lay, emerald",
  },
  {
    handle: "truck-art-crewneck",
    title: "Truck Art",
    type: "Crewneck",
    country: "pakistan",
    price: 98,
    rating: 4.8,
    reviews: 54,
    tag: null,
    arabic: "پھول والی گاڑی",
    arabicMeaning: "“The flowered truck”",
    story:
      "The highways of Pakistan are the world's longest-running art gallery. This crewneck carries a hand-drawn truck-art panel down one sleeve and geometric Islamic patterning across the yoke — loud where it should be, quiet everywhere else.",
    details: [
      "400gsm brushed-back organic fleece",
      "Truck-art sleeve graphic · 6-colour print",
      "Geometric patterning across back yoke",
      "Ribbed collar, cuff and hem",
      "True to size",
    ],
    phLabel: "PRODUCT — Truck Art crewneck · detail on sleeve",
  },
  {
    handle: "cedar-of-the-coast-hoodie",
    title: "Cedar of the Coast",
    type: "Heavyweight Hoodie",
    country: "lebanon",
    price: 128,
    rating: 5.0,
    reviews: 42,
    tag: "New",
    arabic: "أرز الرب",
    arabicMeaning: "“The cedars of God”",
    story:
      "A cedar older than every border drawn around it, printed tall across the back with the coastline running beneath its roots. The chest carries a single word in calligraphy — steadfast — because that is what cedars do.",
    details: [
      "480gsm heavyweight organic cotton fleece",
      "Cedar tree back graphic · coastline base",
      "Calligraphy chest hit · embroidered",
      "Double-lined hood, hidden phone pocket",
      "Relaxed fit",
    ],
    phLabel: "PRODUCT — Cedar of the Coast hoodie · back print",
  },
  {
    handle: "vintage-beirut-long-sleeve",
    title: "Vintage Beirut",
    type: "Long Sleeve Tee",
    country: "lebanon",
    price: 64,
    rating: 4.8,
    reviews: 36,
    tag: null,
    arabic: "بيروت",
    arabicMeaning: "“Beirut”",
    story:
      "A travel poster for a city that never needed one. Phoenician symbols set in a vintage frame — the alphabet started here, after all — with an olive branch embroidered at the cuff like a promise kept.",
    details: [
      "240gsm long-staple cotton jersey",
      "Phoenician travel-poster front graphic",
      "Embroidered olive branch at cuff",
      "Vintage wash · garment dyed",
      "True to size",
    ],
    phLabel: "PRODUCT — Vintage Beirut long sleeve · front graphic",
  },
  {
    handle: "tatreez-border-hoodie",
    title: "Tatreez Border",
    type: "Heavyweight Hoodie",
    country: "palestine",
    price: 128,
    rating: 5.0,
    reviews: 118,
    tag: "Best Seller",
    arabic: "تطريز",
    arabicMeaning: "“Tatreez” — embroidery",
    story:
      "Tatreez is a language mothers taught daughters when nothing else could be carried. A woven embroidery border runs the full length of each sleeve — patterns from Ramallah and Gaza — beneath lettering textured like a keffiyeh's weave.",
    details: [
      "480gsm heavyweight organic cotton fleece",
      "Woven tatreez sleeve borders · both arms",
      "Keffiyeh-textured back lettering",
      "Pattern references documented on hang tag",
      "Relaxed fit",
    ],
    phLabel: "PRODUCT — Tatreez Border hoodie · sleeve detail",
  },
  {
    handle: "olive-branch-crewneck",
    title: "Olive Branch",
    type: "Crewneck",
    country: "palestine",
    price: 98,
    rating: 4.9,
    reviews: 93,
    tag: null,
    arabic: "غصن الزيتون",
    arabicMeaning: "“The olive branch”",
    story:
      "The Jerusalem skyline printed across the back — domes, minarets, bell towers, all of it, together. An olive branch embroidered over the heart, from trees that have outlived every empire that claimed them.",
    details: [
      "400gsm brushed-back organic fleece",
      "Jerusalem skyline back print",
      "Embroidered olive branch chest hit",
      "Arabic typography at nape",
      "True to size",
    ],
    phLabel: "PRODUCT — Olive Branch crewneck · chest embroidery",
  },
  {
    handle: "pyramid-silhouette-hoodie",
    title: "Pyramid Silhouette",
    type: "Heavyweight Hoodie",
    country: "sudan",
    price: 128,
    rating: 4.9,
    reviews: 31,
    tag: "New",
    arabic: "مروي",
    arabicMeaning: "“Meroë” — city of pyramids",
    story:
      "Sudan has more pyramids than Egypt. Nobody tells you that. Gold line-art traces the steep Nubian silhouettes of Meroë across the chest, with geometric patterning down the sleeve in the old Kushite rhythm.",
    details: [
      "480gsm heavyweight organic cotton fleece",
      "Gold line-art pyramid front print",
      "Nubian geometric sleeve pattern",
      "Metallic-thread accent stitching",
      "Relaxed fit",
    ],
    phLabel: "PRODUCT — Pyramid Silhouette hoodie · gold line art",
  },
  {
    handle: "nile-heritage-long-sleeve",
    title: "Nile Heritage",
    type: "Long Sleeve Tee",
    country: "sudan",
    price: 64,
    rating: 4.7,
    reviews: 22,
    tag: null,
    arabic: "النيل",
    arabicMeaning: "“The Nile”",
    story:
      "Two Niles meet at Khartoum and refuse to mix for miles — you can see the line in the water. The river runs down the front; a desert sunrise breaks across the back over a heritage map drawn from memory.",
    details: [
      "240gsm long-staple cotton jersey",
      "Nile confluence front graphic",
      "Desert sunrise back print · heritage map detail",
      "Garment dyed in sand and clay tones",
      "True to size",
    ],
    phLabel: "PRODUCT — Nile Heritage long sleeve · sunrise back",
  },
  {
    handle: "heritage-keffiyeh",
    title: "Heritage Keffiyeh",
    type: "Keffiyeh · Woven Cotton",
    country: "palestine",
    price: 68,
    rating: 5.0,
    reviews: 64,
    tag: null,
    arabic: "كوفية",
    arabicMeaning: "“Keffiyeh”",
    story:
      "Woven, not printed — on looms, the slow way. The classic fishnet weave with a tonal Human Appeal selvedge mark you'd only notice if you knew to look.",
    details: [
      "100% woven cotton · traditional loom",
      "120cm × 120cm",
      "Hand-knotted tassels",
      "Tonal selvedge brand mark",
    ],
    phLabel: "PRODUCT — Heritage keffiyeh · folded, detail weave",
  },
  {
    handle: "hunza-wool-scarf",
    title: "Hunza Valley Scarf",
    type: "Woven Wool Scarf",
    country: "pakistan",
    price: 88,
    rating: 4.8,
    reviews: 19,
    tag: null,
    arabic: "هنزہ",
    arabicMeaning: "“Hunza”",
    story:
      "Loomed wool in the colours the valley turns in October — emerald, gold, deep river blue. Finished with the mountain line from Made of Mountains woven into the final inches.",
    details: [
      "Fine loomed wool blend",
      "Mountain line-art woven end panel",
      "190cm × 35cm · fringed ends",
    ],
    phLabel: "PRODUCT — Hunza wool scarf · draped",
  },
  {
    handle: "sabr-tumbler",
    title: "Sabr Tumbler",
    type: "Insulated Tumbler · 590ml",
    country: "all",
    price: 38,
    rating: 4.9,
    reviews: 45,
    tag: null,
    arabic: "صبر",
    arabicMeaning: "“Sabr” — patience",
    story:
      "One word, engraved where your thumb rests: sabr. Patience. For the long days. Keeps cold for 24 hours, hot for 12 — longer than most tests last.",
    details: [
      "Double-wall vacuum stainless steel",
      "Engraved Arabic word mark",
      "590ml · fits standard cup holders",
      "Powder-coat finish in bone",
    ],
    phLabel: "PRODUCT — Sabr tumbler · engraving detail",
  },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

function getProduct(handle) {
  return PRODUCTS.find((p) => p.handle === handle) || PRODUCTS[0];
}
function formatPrice(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "") + (Number.isInteger(n) ? ".00" : "");
}
