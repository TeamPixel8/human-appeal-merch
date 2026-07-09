/* ============================================================
   HUMAN APPEAL SHOP — launch collection data
   [SHOPIFY: stand-in for Shopify product objects. In the Dawn
   build, collections render from {{ collection.products }} and
   PDPs from {{ product }} — this maps 1:1 to product metafields
   (story, impact, front/back media).]

   Drop 001 — 12 designs across 4 countries.
   Product images: images/products/{handle}-front.png (+ -back.png).
   Impact figures are Human Appeal's own reported numbers.
   ============================================================ */

const COUNTRIES = {
  pakistan: {
    name: "Pakistan",
    arabic: "پاکستان",
    accent: "var(--c-pakistan)",
    line: "Mountains, minarets, and the roads between them.",
    palette: ["#14532D", "#F6F2E9", "#B98A2E", "#1E3A5F"],
    impact: {
      people: "1,535,095",
      lead: "A key hub with a regional office and five field offices. In 2023 we delivered Qurbani, winter aid, flood relief, orphan support, wells, and flood-resistant homes.",
    },
  },
  lebanon: {
    name: "Lebanon",
    arabic: "لبنان",
    accent: "var(--c-lebanon)",
    line: "The cedar stands. The coast remembers.",
    palette: ["#2F4A32", "#7F1D1D", "#F6F2E9", "#C9A97C"],
    impact: {
      people: "92,289",
      lead: "Our work in Lebanon spanned Qurbani and Ramadan projects, food security, emergency support, winter supplies, and hygiene items.",
    },
  },
  palestine: {
    name: "Palestine",
    arabic: "فلسطين",
    accent: "var(--c-palestine)",
    line: "Every stitch a memory. Every thread a return.",
    palette: ["#1B1712", "#7F1D1D", "#414D25", "#F6F2E9"],
    impact: {
      people: "772,215",
      lead: "In 2023 we focused on emergency aid, iftars, Qurbani meat, orphan support, olive-tree planting, clean water, school sanitation, psychosocial care, and ambulance services.",
    },
  },
  sudan: {
    name: "Sudan",
    arabic: "السودان",
    accent: "var(--c-sudan)",
    line: "Older than the pyramids they forgot to mention.",
    palette: ["#E9E1CE", "#B98A2E", "#1B1712", "#96502F"],
    impact: {
      people: "21,331",
      lead: "Our work in Sudan centred on families displaced by the conflict, alongside Ramadan iftars.",
    },
  },
};

/* garment spec blocks reused across the three series */
const DETAILS = {
  origin: [
    "260gsm heavyweight combed cotton",
    "Relaxed, boxy fit — true to size",
    "Chest print: flag, GPS coordinates & country wordmark",
    "Full-back print: provincial map, field offices & impact count",
    "Ribbed crew collar, twin-needle hems",
  ],
  roots: [
    "240gsm heavyweight combed cotton",
    "Oversized fit — size down for a closer cut",
    "Chest hit: “All of Humanity. One Human Appeal.”",
    "Full-back print: national symbol, Arabic wordmark & impact count",
    "Garment-dyed, pre-shrunk",
  ],
  landmark: [
    "240gsm heavyweight combed cotton",
    "Oversized fit — size down for a closer cut",
    "Vintage-wash front print: arched wordmark over landmark line art",
    "Arabic landmark name + national flag",
    "Garment-dyed, pre-shrunk",
  ],
  crewneck: [
    "400gsm garment-washed heavyweight fleece",
    "Relaxed fit with dropped shoulder",
    "Chest print: “Humans Helping Humans,” Arabic wordmark & flag",
    "Ribbed collar, cuffs and hem",
    "Vintage acid wash — each piece unique",
  ],
  capScript: [
    "Structured mid-profile 5-panel",
    "Embroidered varsity-script wordmark",
    "Human Appeal side mark + country flag",
    "Adjustable snapback closure · one size fits most",
  ],
  capTrucker: [
    "Foam front panel, breathable mesh back",
    "Woven, embroidered country patch",
    "Adjustable snapback closure · one size fits most",
    "Two colourways — see gallery",
  ],
  capFlag: [
    "Flat-brim, structured crown",
    "Embroidered flag inside a gold laurel wreath",
    "نداء الإنسان (Human Appeal) arched above",
    "Adjustable snapback closure · one size fits most",
    "Two colourways — see gallery",
  ],
};

const PRODUCTS = [
  /* ---------------- Pakistan ---------------- */
  {
    handle: "pakistan-1", title: "Pakistan Origin", type: "Heavyweight Long Sleeve",
    country: "pakistan", colour: "Emerald Green", price: 72, rating: 5.0, reviews: 128,
    tag: "Best Seller", hasBack: true,
    story: "Emerald heavyweight long sleeve. The chest carries Pakistan's coordinates beneath a crescent and star; turn around and the whole country opens up — a full provincial map from Gilgit-Baltistan down to Karachi, every field office marked. 1,535,095 people helped, worn on your back.",
    details: DETAILS.origin,
  },
  {
    handle: "pakistan-2", title: "Pakistan Roots", type: "Heavyweight Tee",
    country: "pakistan", colour: "Olive", price: 58, rating: 4.9, reviews: 74,
    tag: null, hasBack: true,
    story: "Quiet on the front — “All of Humanity. One Human Appeal.” Loud on the back: a crescent and star drawn bold, the word پاکستان layered behind it like a memory you can't quite let go of. Back to the roots.",
    details: DETAILS.roots,
  },
  {
    handle: "pakistan-3", title: "Faisal Mosque", type: "Vintage Tee",
    country: "pakistan", colour: "Vintage White", price: 58, rating: 4.9, reviews: 41,
    tag: null, hasBack: false,
    story: "The Faisal Mosque rendered in bold line art beneath an arched PAKISTAN — Islamabad's tent-shaped landmark against the Margalla Hills, the way you'd remember it from the back of a car window.",
    details: DETAILS.landmark,
  },

  /* ---------------- Lebanon ---------------- */
  {
    handle: "lebanon-1", title: "Humans Helping Humans Crewneck", type: "Washed Crewneck",
    country: "lebanon", colour: "Vintage Black", price: 98, rating: 5.0, reviews: 52,
    tag: "New", hasBack: false,
    story: "A washed-black crewneck with “Humans Helping Humans” at each shoulder and لبنان drawn large in outline across the chest. Heavyweight, acid-washed, broken-in from the first wear.",
    details: DETAILS.crewneck,
  },
  {
    handle: "lebanon-2", title: "Lebanon Origin", type: "Heavyweight Long Sleeve",
    country: "lebanon", colour: "White", price: 72, rating: 4.9, reviews: 63,
    tag: null, hasBack: true,
    story: "The cedar sits above LEBANON in deep red, coordinates flanking the trunk. On the back, a full governorate map from Akkar to Nabatieh — 92,289 people helped, mapped in the colours of the flag.",
    details: DETAILS.origin,
  },
  {
    handle: "lebanon-3", title: "Lebanon Roots", type: "Heavyweight Tee",
    country: "lebanon", colour: "Brick Red", price: 58, rating: 4.8, reviews: 47,
    tag: null, hasBack: true,
    story: "Brick-red heavyweight tee. Minimal chest hit, and a cedar of Lebanon drawn tall across the back — the tree that has outlived every border drawn around it — with لبنان echoing behind. Back to the roots.",
    details: DETAILS.roots,
  },
  {
    handle: "lebanon-4", title: "Mohammad Al-Amin Mosque", type: "Vintage Tee",
    country: "lebanon", colour: "Vintage White", price: 58, rating: 4.9, reviews: 38,
    tag: null, hasBack: false,
    story: "Beirut's Mohammad Al-Amin Mosque — the blue-domed silhouette on Martyrs' Square — traced in high-contrast line art beneath an arched LEBANON. A skyline that refused to fall.",
    details: DETAILS.landmark,
  },

  /* ---------------- Palestine ---------------- */
  {
    handle: "gaza-1", title: "Palestine Origin", type: "Heavyweight Long Sleeve",
    country: "palestine", colour: "Black", price: 72, rating: 5.0, reviews: 140,
    tag: "Best Seller", hasBack: true,
    story: "Black heavyweight long sleeve. The flag and coordinates sit quiet on the chest; the back holds the whole of Palestine — Jerusalem, Ramallah, Gaza, Hebron, Jaffa — mapped in green and red. 772,215 people helped.",
    details: DETAILS.origin,
  },
  {
    handle: "gaza-2", title: "Palestine Roots", type: "Heavyweight Tee",
    country: "palestine", colour: "Sand", price: 58, rating: 5.0, reviews: 116,
    tag: null, hasBack: true,
    story: "Sand heavyweight tee. The map of Palestine stands inside a keffiyeh — the fishnet and the tatreez zigzag woven straight into the print — with فلسطين layered behind and “Back to the Roots” above. A pattern that is itself a language.",
    details: DETAILS.roots,
  },

  /* ---------------- Sudan ---------------- */
  {
    handle: "sudan-1", title: "Sudan Origin", type: "Heavyweight Long Sleeve",
    country: "sudan", colour: "Ash Grey", price: 72, rating: 4.8, reviews: 34,
    tag: null, hasBack: true,
    story: "Ash-grey heavyweight long sleeve. SUDAN and its coordinates on the chest; on the back, every state from Northern to Blue Nile, from Khartoum to the Red Sea. 21,331 people helped along the Nile corridor.",
    details: DETAILS.origin,
  },
  {
    handle: "sudan-2", title: "Sudan Roots", type: "Heavyweight Tee",
    country: "sudan", colour: "Black", price: 58, rating: 4.9, reviews: 29,
    tag: "New", hasBack: true,
    story: "Black heavyweight tee. A hibiscus — Sudan's karkadeh, the flower brewed at every welcome — drawn in red across the back, السودان layered behind in green. Back to the roots.",
    details: DETAILS.roots,
  },
  {
    handle: "sudan-3", title: "Khartoum Grand Mosque", type: "Vintage Tee",
    country: "sudan", colour: "Vintage White", price: 58, rating: 4.8, reviews: 22,
    tag: null, hasBack: false,
    story: "The Khartoum Grand Mosque caught from below — minaret reaching past an arched SUDAN — in bold black line art. Where the two Niles meet, this is the skyline that greets them.",
    details: DETAILS.landmark,
  },

  /* ---------------- Hats (3 styles × 4 countries) ---------------- */
  {
    handle: "pakistan-hat-1", title: "Pakistan Script Cap", type: "Varsity Snapback",
    country: "pakistan", colour: "Cream / Green", price: 42, rating: 5.0, reviews: 26,
    tag: "New", oneSize: true, images: ["pakistan-hat-1.png"],
    story: "Cream crown, forest-green brim, “Pakistan” embroidered across the front in raised varsity script. The Human Appeal mark sits at one side, the flag at the other.",
    details: DETAILS.capScript,
  },
  {
    handle: "pakistan-hat-2", title: "Pakistan Patch Trucker", type: "Trucker Cap",
    country: "pakistan", colour: "Green/White · Black", price: 42, rating: 4.9, reviews: 18,
    tag: null, oneSize: true, images: ["pakistan-hat-2-v1.png", "pakistan-hat-2-v2.png"],
    story: "Foam-front trucker with a woven Pakistan patch — green and gold, drawn in the ornate style of a truck-art panel — on a breathable mesh back. In green-and-white or all-black.",
    details: DETAILS.capTrucker,
  },
  {
    handle: "pakistan-hat-3", title: "Pakistan Flag Snapback", type: "Flat-Brim Snapback",
    country: "pakistan", colour: "White · Black", price: 42, rating: 4.8, reviews: 14,
    tag: null, oneSize: true, images: ["pakistan-hat-3-v1.png", "pakistan-hat-3-v2.png"],
    story: "The Pakistan flag embroidered inside a gold laurel wreath, نداء الإنسان arched above. Flat brim, structured crown, in clean white or black.",
    details: DETAILS.capFlag,
  },

  {
    handle: "lebanon-hat-1", title: "Lebanon Script Cap", type: "Varsity Snapback",
    country: "lebanon", colour: "Cream / Red", price: 42, rating: 5.0, reviews: 21,
    tag: null, oneSize: true, images: ["lebanon-hat-1.png"],
    story: "Cream crown, red brim, “Lebanon” swept across the front in red varsity script — with the cedar flag at the side. Clean, collegiate, unmistakably Beirut.",
    details: DETAILS.capScript,
  },
  {
    handle: "lebanon-hat-2", title: "Lebanon Patch Trucker", type: "Trucker Cap",
    country: "lebanon", colour: "White · Black", price: 42, rating: 4.8, reviews: 12,
    tag: null, oneSize: true, images: ["lebanon-hat-2-v1.png", "lebanon-hat-2-v2.png"],
    story: "Foam-front trucker carrying a woven Lebanon patch on a breathable mesh back. In white or all-black.",
    details: DETAILS.capTrucker,
  },
  {
    handle: "lebanon-hat-3", title: "Lebanon Flag Snapback", type: "Flat-Brim Snapback",
    country: "lebanon", colour: "White · Black", price: 42, rating: 4.9, reviews: 16,
    tag: null, oneSize: true, images: ["lebanon-hat-3-v1.png", "lebanon-hat-3-v2.png"],
    story: "The Lebanese flag and its cedar embroidered inside a gold laurel wreath, نداء الإنسان arched above. Flat brim, in white or black.",
    details: DETAILS.capFlag,
  },

  {
    handle: "gaza-hat-1", title: "Palestine Script Cap", type: "Varsity Snapback",
    country: "palestine", colour: "Black", price: 42, rating: 5.0, reviews: 44,
    tag: "New", oneSize: true, images: ["gaza-hat-1.png"],
    story: "All-black crown with “Palestine” in bold white varsity script, the flag stitched at the side. Simple, heavy, worn with intent.",
    details: DETAILS.capScript,
  },
  {
    handle: "gaza-hat-2", title: "Palestine Patch Trucker", type: "Trucker Cap",
    country: "palestine", colour: "White · Black", price: 42, rating: 5.0, reviews: 31,
    tag: null, oneSize: true, images: ["gaza-hat-2-v1.png", "gaza-hat-2-v2.png"],
    story: "Foam-front trucker with a woven Palestine patch — the wordmark framed in red, green and black with فلسطين beneath — on a breathable mesh back. In white or all-black.",
    details: DETAILS.capTrucker,
  },
  {
    handle: "gaza-hat-3", title: "Palestine Flag Snapback", type: "Flat-Brim Snapback",
    country: "palestine", colour: "White · Black", price: 42, rating: 5.0, reviews: 27,
    tag: null, oneSize: true, images: ["gaza-hat-3-v1.png", "gaza-hat-3-v2.png"],
    story: "The Palestinian flag embroidered inside a gold laurel wreath, نداء الإنسان arched above. Flat brim, in white or black.",
    details: DETAILS.capFlag,
  },

  {
    handle: "sudan-hat-1", title: "Sudan Script Cap", type: "Varsity Snapback",
    country: "sudan", colour: "Cream / Black", price: 42, rating: 4.9, reviews: 13,
    tag: null, oneSize: true, images: ["sudan-hat-1.png"],
    story: "Cream crown, black brim, “Sudan” in black varsity script with the flag at the side. Warm, understated, built to fade in beautifully.",
    details: DETAILS.capScript,
  },
  {
    handle: "sudan-hat-2", title: "Sudan Patch Trucker", type: "Trucker Cap",
    country: "sudan", colour: "White · Black", price: 42, rating: 4.8, reviews: 9,
    tag: null, oneSize: true, images: ["sudan-hat-2-v1.png", "sudan-hat-2-v2.png"],
    story: "Foam-front trucker with a woven Sudan patch on a breathable mesh back. In white or all-black.",
    details: DETAILS.capTrucker,
  },
  {
    handle: "sudan-hat-3", title: "Sudan Flag Snapback", type: "Flat-Brim Snapback",
    country: "sudan", colour: "White · Black", price: 42, rating: 4.8, reviews: 11,
    tag: null, oneSize: true, images: ["sudan-hat-3-v1.png", "sudan-hat-3-v2.png"],
    story: "The Sudanese flag embroidered inside a gold laurel wreath, نداء الإنسان arched above. Flat brim, in white or black.",
    details: DETAILS.capFlag,
  },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

function getProduct(handle) {
  return PRODUCTS.find((p) => p.handle === handle) || PRODUCTS[0];
}
function productImg(handle, side) {
  return "images/products/" + handle + "-" + side + ".png";
}
/* Ordered image list for a product. Explicit `images` (hats/colourways) win;
   otherwise derive front (+ back) from the handle (shirts). First entry is the
   card thumbnail + PDP hero; the rest are extra PDP gallery views. */
function productImages(p) {
  if (p.images && p.images.length) return p.images.map((f) => "images/products/" + f);
  const list = [productImg(p.handle, "front")];
  if (p.hasBack) list.push(productImg(p.handle, "back"));
  return list;
}
function formatPrice(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "") + (Number.isInteger(n) ? ".00" : "");
}
