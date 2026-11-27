// Deal data for DealBeacon, Black Friday 2026.
// Every price below was checked by the builder on Nov 27, 2026 (Black Friday)
// in the deals source named on each deal. Sale and usual prices are the ones
// that source reported for that store; the discount is computed from them.

export const CHECKED_ON = "Nov 27, 2026, 07:10 UTC";

export const DEALS = [
  {
    id: "airpods-pro-3-amazon",
    name: "Apple AirPods Pro 3",
    store: "Amazon",
    storeUrl: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    category: "Audio",
    sale: 149,
    usual: 249,
    verdict: "new-low",
    evidence: "Lowest price ever tracked — $20 below the previous low of $169.",
    source: "CNN Underscored",
    sourceUrl: "https://www.cnn.com/cnn-underscored/deals/amazon-black-friday-2026-11-25",
    alsoAt: "Also $179.99 at Target and $179 at Best Buy.",
    blurb: "Apple's newest earbuds with active noise cancellation, down $100."
  },
  {
    id: "sony-xm5-bestbuy",
    name: "Sony WH-1000XM5 Noise-Cancelling Headphones",
    store: "Best Buy",
    storeUrl: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    category: "Audio",
    sale: 169,
    usual: 398,
    verdict: "new-low",
    evidence: "Best Buy doorbuster price, $229 under list — the lowest tracked this season.",
    source: "BeeBulletin, from Best Buy's release",
    sourceUrl: "https://beebulletin.com/black-friday-sale-dates-by-store/",
    blurb: "Sony's flagship over-ear noise-cancelling headphones, 58% off."
  },
  {
    id: "beats-studio-pro-target",
    name: "Beats Studio Pro Wireless Headphones",
    store: "Target",
    storeUrl: "https://www.target.com/s?searchTerm=Beats+Studio+Pro",
    category: "Audio",
    sale: 149.99,
    usual: 349.99,
    verdict: "strong",
    evidence: "$200 under list — 57% off at Target's Black Friday sale.",
    source: "FlashDealFeed, Target deals checked Nov 25",
    sourceUrl: "https://flashdealfeed.com/target-black-friday-deals/",
    blurb: "Over-ear wireless headphones with active noise cancelling."
  },
  {
    id: "airpods-4-target",
    name: "Apple AirPods 4",
    store: "Target",
    storeUrl: "https://www.target.com/s?searchTerm=Apple+AirPods+4",
    category: "Audio",
    sale: 100,
    usual: 130,
    verdict: "strong",
    evidence: "$30 under list at Target; Amazon lists them at $89 in some reports.",
    source: "RetailShout, Target Black Friday deals",
    sourceUrl: "https://retailshout.com/black-friday-at-target-the-best-deals-on-tech-tools-tvs-more/",
    blurb: "Apple's entry wireless earbuds, $30 off for Black Friday."
  },
  {
    id: "macbook-air-m5-bestbuy",
    name: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)",
    store: "Best Buy",
    storeUrl: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+M5+13-inch",
    category: "Tech",
    sale: 1049,
    usual: 1299,
    verdict: "strong",
    evidence: "$250 under list on the M5 Air; Amazon lists the same config at $989.",
    source: "BeeBulletin, from Best Buy's release",
    sourceUrl: "https://beebulletin.com/black-friday-sale-dates-by-store/",
    blurb: "Apple's newest thin-and-light laptop with the M5 chip."
  },
  {
    id: "apple-watch-s12-amazon",
    name: "Apple Watch Series 12 (GPS, 42mm)",
    store: "Amazon",
    storeUrl: "https://www.amazon.com/s?k=Apple+Watch+Series+12",
    category: "Tech",
    sale: 299,
    usual: 399,
    verdict: "strong",
    evidence: "$100 off Apple's newest flagship watch; the best price to date.",
    source: "CNN Underscored",
    sourceUrl: "https://www.cnn.com/cnn-underscored/deals/amazon-black-friday-2026-11-25",
    blurb: "Apple's newest flagship smartwatch, $100 off for Black Friday."
  },
  {
    id: "hp-omnibook-5-bestbuy",
    name: "HP OmniBook 5 14-inch 2K OLED Touchscreen Laptop",
    store: "Best Buy",
    storeUrl: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+OLED",
    category: "Tech",
    sale: 449.99,
    usual: 799.99,
    verdict: "strong",
    evidence: "$350 off list on the OLED touchscreen model — a Best Buy doorbuster.",
    source: "9to5Toys, Best Buy Black Friday Week 4",
    sourceUrl: "https://9to5toys.com/2026/11/23/best-buy-black-friday-week-4-deals-now-live/",
    blurb: "14-inch OLED touchscreen laptop, $350 off for Black Friday."
  },
  {
    id: "tcl-65-tv-bestbuy",
    name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)",
    store: "Best Buy",
    storeUrl: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV",
    category: "TVs",
    sale: 229.99,
    usual: 469.99,
    verdict: "strong",
    evidence: "$240 off list — Best Buy's doorbuster TV price.",
    source: "BeeBulletin, from Best Buy's release",
    sourceUrl: "https://beebulletin.com/black-friday-sale-dates-by-store/",
    blurb: "Big-screen 4K Fire TV for half price."
  },
  {
    id: "hisense-75-tv-walmart",
    name: "Hisense 75-inch H5R1 Series 4K UHD HDR Smart Roku TV",
    store: "Walmart",
    storeUrl: "https://www.walmart.com/search?q=Hisense+75-inch+H5R1+4K+Roku+TV",
    category: "TVs",
    sale: 328,
    usual: 668,
    verdict: "strong",
    evidence: "$340 off list on the 75-inch 4K Roku TV.",
    source: "ComicBook, Walmart Black Friday deals",
    sourceUrl: "https://comicbook.com/crate/walmart-early-black-friday-deals-2026/",
    blurb: "75-inch 4K HDR Roku TV, about half price."
  },
  {
    id: "samsung-frame-55-target",
    name: "Samsung 55-inch The Frame TV",
    store: "Target",
    storeUrl: "https://www.target.com/s?searchTerm=Samsung+55-inch+The+Frame+TV",
    category: "TVs",
    sale: 899.99,
    usual: 1199.99,
    verdict: "strong",
    evidence: "$300 off Samsung's art TV, which shows artwork when switched off.",
    source: "FlashDealFeed, Target deals checked Nov 25",
    sourceUrl: "https://flashdealfeed.com/target-black-friday-deals/",
    blurb: "The TV that looks like a framed picture when it's off."
  },
  {
    id: "shark-powerdetect-bestbuy",
    name: "Shark PowerDetect Speed Cordless Stick Vacuum",
    store: "Best Buy",
    storeUrl: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+Cordless+Vacuum",
    category: "Home",
    sale: 199.99,
    usual: 499.99,
    verdict: "new-low",
    evidence: "$300 off list — Best Buy's doorbuster vacuum price.",
    source: "BeeBulletin, from Best Buy's release",
    sourceUrl: "https://beebulletin.com/black-friday-sale-dates-by-store/",
    blurb: "Shark's cordless stick vacuum, 60% off."
  },
  {
    id: "dyson-v9-amazon",
    name: "Dyson V9 Motorbar Cordless Stick Vacuum",
    store: "Amazon",
    storeUrl: "https://www.amazon.com/s?k=Dyson+V9+Motorbar+Cordless+Vacuum",
    category: "Home",
    sale: 269.99,
    usual: 599.99,
    verdict: "new-low",
    evidence: "55% off; matches the lowest price ever, seen only twice this year.",
    source: "CNN Underscored",
    sourceUrl: "https://www.cnn.com/cnn-underscored/deals/amazon-black-friday-2026-11-25",
    alsoAt: "Also $269.99 at Target.",
    blurb: "Dyson's most affordable stick vacuum, exclusive to Amazon."
  },
  {
    id: "dyson-v12-walmart",
    name: "Dyson V12 Detect Slim Cordless Vacuum",
    store: "Walmart",
    storeUrl: "https://www.walmart.com/search?q=Dyson+V12+Detect+Slim+Cordless+Vacuum",
    category: "Home",
    sale: 429.99,
    usual: 729.99,
    verdict: "strong",
    evidence: "$300 off MSRP on the laser-detect slim model.",
    source: "ComicBook, Walmart Black Friday deals",
    sourceUrl: "https://comicbook.com/crate/walmart-early-black-friday-deals-2026/",
    blurb: "Dyson's slim laser vacuum, $300 off."
  },
  {
    id: "kitchenaid-mixer-target",
    name: "KitchenAid 5.5-Quart Bowl-Lift Stand Mixer",
    store: "Target",
    storeUrl: "https://www.target.com/s?searchTerm=KitchenAid+5.5+Quart+Bowl-Lift+Stand+Mixer",
    category: "Kitchen",
    sale: 300,
    usual: 500,
    verdict: "strong",
    evidence: "$200 off list — 40% off the bowl-lift mixer.",
    source: "RetailShout, Target Black Friday deals",
    sourceUrl: "https://retailshout.com/black-friday-at-target-the-best-deals-on-tech-tools-tvs-more/",
    blurb: "The classic stand mixer, $200 off."
  },
  {
    id: "lego-cantina-target",
    name: "LEGO Star Wars SMART Play: Mos Eisley Cantina",
    store: "Target",
    storeUrl: "https://www.target.com/s?searchTerm=LEGO+Star+Wars+Mos+Eisley+Cantina",
    category: "Toys",
    sale: 39,
    usual: 65,
    verdict: "strong",
    evidence: "$26 off list in Target's LEGO event, up to 40% off sets.",
    source: "FlashDealFeed, Target deals checked Nov 25",
    sourceUrl: "https://flashdealfeed.com/target-black-friday-deals/",
    blurb: "Build the Star Wars cantina scene, 40% off."
  },
  {
    id: "lego-parrot-amazon",
    name: "LEGO Creator 3-in-1 Exotic Parrot",
    store: "Amazon",
    storeUrl: "https://www.amazon.com/s?k=LEGO+Creator+3-in-1+Exotic+Parrot",
    category: "Toys",
    sale: 11,
    usual: 20,
    verdict: "new-low",
    evidence: "Best price ever seen for this set, 44% off.",
    source: "DealNews",
    sourceUrl: "https://www.dealnews.com/LEGO-Black-Friday-Deals-at-Walmart-Up-to-50-off-free-shipping-w-35/22424136.html",
    blurb: "Three builds in one box — parrot, frog or fish — for $11."
  },
  {
    id: "lego-jango-walmart",
    name: "LEGO Star Wars Jango Fett Helmet",
    store: "Walmart",
    storeUrl: "https://www.walmart.com/search?q=LEGO+Star+Wars+Jango+Fett+Helmet",
    category: "Toys",
    sale: 35,
    usual: 70,
    verdict: "strong",
    evidence: "Half price on the display helmet set at Walmart.",
    source: "Star Wars Fans, LEGO Star Wars Black Friday 2026",
    sourceUrl: "https://starwars-fans.com/2026/11/lego-star-wars-black-friday-deals/",
    blurb: "Buildable Jango Fett helmet for the shelf, 50% off."
  },
  {
    id: "switch2-bundle-bestbuy",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Best Buy",
    storeUrl: "https://www.bestbuy.com/site/searchpage.jsp?st=Nintendo+Switch+2+Mario+Kart+World+Bundle",
    category: "Gaming",
    sale: 499.99,
    usual: 549.99,
    verdict: "routine",
    evidence: "First discount on the bundle, but only $50 off — a modest cut.",
    source: "9to5Toys, Best Buy Black Friday Week 4",
    sourceUrl: "https://9to5toys.com/2026/11/23/best-buy-black-friday-week-4-deals-now-live/",
    alsoAt: "Also $499.99 at Amazon.",
    blurb: "The new Switch 2 with Mario Kart World included, $50 off."
  }
];

export const CATEGORIES = ["All", "Audio", "Tech", "TVs", "Home", "Kitchen", "Toys", "Gaming"];
export const STORES = ["All stores", "Amazon", "Best Buy", "Target", "Walmart"];

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saving(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export const VERDICT_LABELS = {
  "new-low": "New low",
  "strong": "Strong price",
  "routine": "Routine sale"
};
