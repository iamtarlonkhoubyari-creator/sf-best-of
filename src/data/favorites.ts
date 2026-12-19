// t's favorite things — the gift guide.
// One file to edit: add a link by filling in `href`, add a product by adding an item.
// An item with no `href` (and no `options`) shows as "link coming soon".

export type LinkKind = "amazon" | "referral";

export type Option = {
  label: string;
  href: string;
  kind?: LinkKind;
};

export type Favorite = {
  name: string;
  brand?: string;
  detail?: string;      // shade, size, colorway
  href?: string;
  kind?: LinkKind;      // amazon = affiliate, referral = referral credit
  options?: Option[];   // for rows with more than one version
  note?: string;        // my words, shown as a quote
  staple?: boolean;     // ♥ — i own or use it
  wishlist?: boolean;
  status?: string;      // e.g. "sold out when checked"
  image?: string;       // optional: /favorites/<file>.jpg in /public
};

export type FavoriteCategory = {
  id: string;
  title: string;
  quote?: string;       // my words about the category
  disclosure?: string;
  tint: string;         // tile background
  accent: string;       // tile text / number
  items: Favorite[];
};

export const AMAZON_STATEMENT =
  "As an Amazon Associate I earn from qualifying purchases.";

export const FAVORITES: FavoriteCategory[] = [
  {
    id: "style",
    title: "style & cozy things",
    tint: "#FBE1E6",
    accent: "#B8324F",
    items: [
      {
        name: "The Clara",
        brand: "Margaux",
        detail: "espresso suede",
        href: "https://margauxny.com/products/the-clara-espresso-suede",
        staple: true,
      },
      {
        name: "Sage green jacquard shoulder bag",
        brand: "Etsy",
        href: "https://www.etsy.com/listing/4610242088/sage-green-jacquard-shoulder-bag-with?ref=share_ios_native_control",
      },
      {
        name: "Terry robe",
        brand: "Hommey",
        detail: "ruby",
        href: "https://us.gethommey.com/collections/terry-robes/products/robe-ruby",
      },
      {
        name: "Women's mini t-shirt",
        brand: "UNIQLO",
        detail: "white",
        href: "https://www.uniqlo.com/us/en/products/E465760-000/00?colorDisplayCode=00",
        staple: true,
      },
    ],
  },
  {
    id: "beauty",
    title: "beauty",
    disclosure:
      "I may earn a commission if you buy through the nail links marked Amazon affiliate link.",
    tint: "#FFE4D1",
    accent: "#B4581C",
    items: [
      {
        name: "TheraFace mask",
        brand: "Therabody",
        options: [
          { label: "original", href: "https://www.therabody.com/products/theraface-mask" },
          { label: "glo (LED)", href: "https://www.therabody.com/products/theraface-mask-glo-led-light-mask" },
        ],
      },
      {
        name: "HD Skin Face Essentials cream palette",
        brand: "Make Up For Ever",
        detail: "palette 1: light to medium",
        href: "https://www.kohls.com/product/prd-6881418/make-up-for-ever-hd-skin-face-essentials-long-lasting-full-face-cream-palette.jsp",
        note: "a perfect go to palette for everyday",
      },
      {
        name: "Major Headlines blush duo",
        brand: "Patrick Ta",
        detail: "She Goes to the Gym (cool mauve rose)",
        href: "https://patrickta.com/products/creme-powder-blush-duos?variant=52068616733041",
        note: "My go-to shade",
      },
      {
        name: "Pimple patches",
        brand: "COSRX",
        options: [
          { label: "acne pimple master", href: "https://www.cosrx.com/products/acne-pimple-master-patch" },
          { label: "clear fit master", href: "https://www.cosrx.com/products/clear-fit-master-patch" },
        ],
      },
      {
        name: "Short oval french tip press-ons",
        brand: "Modelones",
        href: "https://www.amazon.com/dp/B0DJ7C25G9?th=1",
      },
      {
        name: "Drip & clog proof nail glue",
        brand: "Beauty Secrets",
        href: "https://link.amazon/B01ZsZnA2",
        kind: "amazon",
      },
    ],
  },
  {
    id: "wellness",
    title: "wellness",
    disclosure:
      "I may receive a referral credit if you sign up through my Function Health or Oura link.",
    tint: "#DDF3E8",
    accent: "#2E7A57",
    items: [
      {
        name: "Function Health",
        href: "https://my.functionhealth.com/signup?code=FH5RD59JDX&_saasquatch=FH5RD59JDX&d=FHREF25",
        kind: "referral",
        staple: true,
      },
      {
        name: "Oura Ring",
        href: "https://ouraring.com/discount/f3e67716b7?utm_source=user&utm_medium=iac_raf&utm_type=alwayson-cvr&utm_campaign=2027RAF&utm_variant=2027_raf_november",
        kind: "referral",
        staple: true,
      },
      {
        name: "Daily electrolytes",
        brand: "Thorne",
        options: [
          { label: "watermelon (my favorite)", href: "https://www.thorne.com/products/dp/daily-electrolytes-watermelon-flavored-drink-mix" },
          { label: "variety pack", href: "https://www.thorne.com/products/dp/daily-electrolytes-30-stick-variety-pack" },
        ],
      },
      {
        name: "Hormonal balance support",
        brand: "Perelel",
        detail: "contains DIM",
        href: "https://perelelhealth.com/products/hormonal-balance-support",
        note: "helps me with my PMDD + luteal phase",
      },
    ],
  },
  {
    id: "home",
    title: "home, hosting & tech",
    disclosure:
      "I may receive a referral credit through the Our Place referral link and may earn a commission through the Amazon TV link.",
    tint: "#EEE2F6",
    accent: "#6E3F8C",
    items: [
      {
        name: "Cooking & dining collection",
        brand: "H&M Home",
        href: "https://www2.hm.com/en_us/home/products/cooking-dining.html",
      },
      {
        name: "Striped cotton sateen tablecloth",
        brand: "H&M Home",
        detail: "light taupe / striped",
        href: "https://www2.hm.com/en_us/productpage.1335213002.html",
        staple: true,
      },
      {
        name: "2-pack reactive-glaze stoneware mugs",
        brand: "H&M Home",
        detail: "light beige",
        href: "https://www2.hm.com/en_us/productpage.1336688001.html",
        staple: true,
      },
      {
        name: "Salted Sea incense holder and sticks",
        brand: "H&M Home",
        href: "https://www2.hm.com/en_us/productpage.1345299001.html",
      },
      {
        name: "Tiered stainless steel serving stand",
        brand: "H&M Home",
        detail: "silver",
        href: "https://www2.hm.com/en_us/productpage.1349045001.html",
      },
      {
        name: "Oversized Scroll of Blooms tapestry",
        brand: "Magnolia",
        href: "https://magnolia.com/products/oversized-scroll-of-blooms-tapestry",
      },
      {
        name: "Main plates",
        brand: "Our Place",
        detail: "set of 4 in char",
        href: "https://fromourplace.com/products/the-main-plate?variant=29224156004427",
        staple: true,
      },
      {
        name: "Salad plates",
        brand: "Our Place",
        detail: "set of 4 in char",
        href: "https://fromourplace.com/products/salad-plates?variant=42452985938114",
        staple: true,
      },
      {
        name: "Serving platters",
        brand: "Our Place",
        detail: "set of 2 in spice",
        href: "https://fromourplace.com/products/serving-platters?variant=42412629721282",
        staple: true,
      },
      {
        name: "Serving bowls",
        brand: "Our Place",
        detail: "set of 2 in spice",
        href: "https://fromourplace.com/products/serving-bowls?variant=42412639879362",
        staple: true,
      },
      {
        name: "Our Place referral",
        brand: "Our Place",
        detail: "for anything on the site",
        href: "https://rwrd.io/ref_Q512QWJ?c",
        kind: "referral",
      },
      {
        name: "Custom heirloom plate",
        brand: "COSA",
        href: "https://cosaceramica.com/shop/p/custom-heirloom-plate",
        note: "on my wish list - a great gift for someone who loves to host",
        wishlist: true,
      },
      {
        name: "75-inch M70H 4K mini LED smart TV",
        brand: "Samsung",
        href: "https://link.amazon/B0cL32JEb",
        kind: "amazon",
        staple: true,
      },
      {
        name: "B39 E12 white & color ambiance bulb",
        brand: "Philips Hue",
        href: "https://www.philips-hue.com/en-us/p/hue-white-and-color-ambiance-b39-candle-e12-led-smart-bulb/046677608576",
      },
      {
        name: "Table lamp",
        brand: "IKEA",
        options: [
          { label: "FADO in white", href: "https://www.ikea.com/us/en/p/fado-table-lamp-white-70096377/" },
          { label: "DEJSA in beige/opal", href: "https://www.ikea.com/us/en/p/dejsa-table-lamp-beige-opal-glass-00404987/" },
        ],
      },
    ],
  },
  {
    id: "quirky-home",
    title: "quirky home things",
    disclosure:
      "I may earn a commission if you buy through the link marked Amazon affiliate link.",
    tint: "#FFF0C7",
    accent: "#8A6100",
    items: [
      {
        name: "Vintage Rakel Wayersvang teak-and-brass candleholder",
        brand: "Etsy",
        href: "https://www.etsy.com/listing/4581399132/vintage-rakel-wayersvang-rw-norway-teak?ref=share_ios_native_control",
      },
      {
        name: "Vintage swan place card holders",
        brand: "Etsy",
        href: "https://www.etsy.com/listing/4442675680/vintage-swan-shaped-place-card-holders?ref=share_ios_native_control",
      },
      {
        name: "Abstract orchid woven blanket",
        brand: "Etsy",
        href: "https://www.etsy.com/listing/4600990303/abstract-orchid-print-textured-woven?ref=share_ios_native_control",
      },
      {
        name: "Handmade gemstone spoon set",
        brand: "Etsy",
        href: "https://www.etsy.com/listing/4521996992/set-of-handmade-gemstone-spoon-custom?ref=share_ios_native_control",
        status: "sold out when checked",
      },
      {
        name: "Variety Show (1908)",
        brand: "Ernst Ludwig Kirchner",
        detail: "print, Abigail Bell",
        href: "https://abigailbell.com/collections/portraits/products/kirchner-variety-show-print-1908",
        note: "brings me so much joy",
        staple: true,
      },
      {
        name: "Red Sky at Night",
        brand: "Maria Murphy",
        detail: "print, PSTR Studio",
        href: "https://www.pstrstudio.com/products/maria-murphy-red-sky-at-night",
      },
      {
        name: "Hand-painted silk bojagi wall hanging",
        brand: "Etsy",
        href: "https://www.etsy.com/listing/1666013777/hand-painted-silk-bojagi-wall-hanging?ref=user_profile",
      },
      {
        name: "Peel and stick backsplash tile",
        brand: "Weimeisc",
        detail: "red mixed",
        href: "https://link.amazon/B07WDXDZu",
        kind: "amazon",
        staple: true,
      },
      {
        name: "Backgammon sets",
        brand: "Jonathan Adler",
        href: "https://jonathanadler.com/collections/backgammon-sets",
        note: "I collect them + have gifted them",
      },
      {
        name: "Saville backgammon set",
        brand: "Jonathan Adler",
        detail: "orange",
        href: "https://jonathanadler.com/products/saville-backgammon-set-orange-35931",
      },
      {
        name: "Eyes backgammon",
        brand: "The Go-To",
        href: "https://thegoto.com/products/eyes-backgammon?variant=43287218421913",
        note: "on my favorites list",
      },
      {
        name: "Luxury marble backgammon set",
        brand: "Etsy",
        href: "https://etsy.com/listing/1810541011",
        note: "on my favorites list",
      },
    ],
  },
  {
    id: "game-night",
    title: "game night",
    tint: "#DCEAFA",
    accent: "#2B64A8",
    items: [
      {
        name: "Vintage 1983 KEM mallard duck playing cards",
        brand: "eBay",
        detail: "double deck, one-off listing",
        href: "https://www.ebay.com/itm/198084257552",
        note: "very nostalgic to me - I collect decks of cards so anything nostalgic and homey, I like to source them from Ebay or vintage stores",
      },
    ],
  },
  {
    id: "books",
    title: "books",
    disclosure:
      "The Amazon book links are affiliate links. I may earn a commission if you buy through them.",
    tint: "#FADCD6",
    accent: "#A8352B",
    items: [
      { name: "Bluets", brand: "Maggie Nelson", href: "https://link.amazon/B00oNEBRX", kind: "amazon" },
      { name: "I Who Have Never Known Men", brand: "Jacqueline Harpman", href: "https://link.amazon/B08lTQQ9V", kind: "amazon" },
      { name: "The Septembers of Shiraz", brand: "Dalia Sofer", href: "https://link.amazon/B09jTp4xE", kind: "amazon" },
      { name: "Want: Sexual Fantasies by Anonymous", brand: "collected by Gillian Anderson", href: "https://link.amazon/B0bTkZfw2", kind: "amazon" },
      { name: "The Lion Women of Tehran", brand: "Marjan Kamali", href: "https://link.amazon/B05rhx2j6", kind: "amazon" },
    ],
  },
];

export const FAVORITES_TOTAL = FAVORITES.reduce((n, c) => n + c.items.length, 0);
