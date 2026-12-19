// tt's favorite things — the gift guide.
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
  image?: string;       // product photo URL (or /favorites/<file>.jpg in /public)
  fit?: "contain" | "cover"; // contain = product shot on white, cover = lifestyle photo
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
    id: "home",
    title: "home",
    tint: "#E6EEF7",
    accent: "#3D5F8A",
    items: [
      {
        name: "Oversized Scroll of Blooms tapestry",
        brand: "Magnolia",
        href: "https://magnolia.com/products/oversized-scroll-of-blooms-tapestry",
        image: "https://magnolia.com/cdn/shop/files/YSL00011MM.jpg?v=1776273490",
        fit: "cover",
      },
      {
        name: "Table lamp",
        brand: "IKEA",
        options: [
          { label: "FADO in white", href: "https://www.ikea.com/us/en/p/fado-table-lamp-white-70096377/" },
          { label: "DEJSA in beige/opal", href: "https://www.ikea.com/us/en/p/dejsa-table-lamp-beige-opal-glass-00404987/" },
        ],
        image: "https://www.ikea.com/us/en/images/products/fado-table-lamp-white__0606976_pe682645_s5.jpg",
        fit: "contain",
      },
      {
        name: "Salted Sea incense holder and sticks",
        brand: "H&M Home",
        href: "https://www2.hm.com/en_us/productpage.1345299001.html",
        image: "https://image.hm.com/assets/hm/50/a6/50a6d35755ad33c90671be906bbdb8156b1f23cf.jpg?imwidth=1260",
        fit: "cover",
      },
      {
        name: "Vintage brass clam shell bookends",
        brand: "1stDibs",
        detail: "1960s–70s",
        href: "https://www.1stdibs.com/furniture/more-furniture-collectibles/home-accents/bookends/vintage-brass-clam-shell-bookends-1960s-70s-coastal-decor/id-f_53391532/",
        image: "https://a.1stdibscdn.com/vintage-brass-clam-shell-bookends-1960s-70s-coastal-decor-for-sale/f_8134/1796055698218/mobilejpegupload_FE22242F515A4E34ACE01D3F4707B3EA_master_bg_processed.jpg?width=768",
        fit: "contain",
      },
    ],
  },
  {
    id: "hosting",
    title: "hosting",
    disclosure:
      "I may receive a referral credit through the Our Place referral link.",
    tint: "#EEE2F6",
    accent: "#6E3F8C",
    items: [
      {
        name: "Main plates",
        brand: "Our Place",
        detail: "set of 4 in char",
        href: "https://fromourplace.com/products/the-main-plate?variant=29224156004427",
        staple: true,
        image: "https://fromourplace.com/cdn/shop/files/our-place-MainPlates-Char.jpg?v=1744664753",
        fit: "cover",
      },
      {
        name: "Salad plates",
        brand: "Our Place",
        detail: "set of 4 in char",
        href: "https://fromourplace.com/products/salad-plates?variant=42452985938114",
        staple: true,
        image: "https://fromourplace.com/cdn/shop/files/midiplates_char.jpg?v=1705463896",
        fit: "cover",
      },
      {
        name: "Serving platters",
        brand: "Our Place",
        detail: "set of 2 in spice",
        href: "https://fromourplace.com/products/serving-platters?variant=42412629721282",
        staple: true,
        image: "https://fromourplace.com/cdn/shop/files/Gather_Platters_-_Spice_4e4fa5e2-5491-468f-92bd-f6a84f284074.jpg?v=1733776698",
        fit: "cover",
      },
      {
        name: "Serving bowls",
        brand: "Our Place",
        detail: "set of 2 in spice",
        href: "https://fromourplace.com/products/serving-bowls?variant=42412639879362",
        staple: true,
        image: "https://fromourplace.com/cdn/shop/files/pink_serving_bowls_a381be59-6583-4c2a-9438-72a8475d3d33.jpg?v=1733427630",
        fit: "cover",
      },
      {
        name: "Our Place referral",
        brand: "Our Place",
        detail: "for anything on the site",
        href: "https://rwrd.io/ref_Q512QWJ?c",
        kind: "referral",
        image: "https://fromourplace.com/cdn/shop/files/our-place-MainPlates-Char.jpg?v=1744664753",
        fit: "cover",
      },
      {
        name: "Custom heirloom plate",
        brand: "COSA",
        href: "https://cosaceramica.com/shop/p/custom-heirloom-plate",
        note: "on my wish list - a great gift for someone who loves to host",
        wishlist: true,
        image: "https://static1.squarespace.com/static/62fdb12e50b2375583a40b8d/62fdb17185bc550335b6d44a/684d92111ef4b52dec08e55a/1749914129214/Tezza-9208.JPG?format=1000w",
        fit: "cover",
      },
      {
        name: "Striped cotton sateen tablecloth",
        brand: "H&M Home",
        detail: "light taupe / striped",
        href: "https://www2.hm.com/en_us/productpage.1335213002.html",
        staple: true,
        image: "https://image.hm.com/assets/hm/70/0f/700f990c8120d4124654beb4add478336dccea0c.jpg?imwidth=1260",
        fit: "cover",
      },
      {
        name: "2-pack reactive-glaze stoneware mugs",
        brand: "H&M Home",
        detail: "light beige",
        href: "https://www2.hm.com/en_us/productpage.1336688001.html",
        staple: true,
        image: "https://image.hm.com/assets/hm/7d/9e/7d9ee247b64340ce05f3755a71985c6e3c175f8b.jpg?imwidth=1260",
        fit: "cover",
      },
      {
        name: "Tiered stainless steel serving stand",
        brand: "H&M Home",
        detail: "silver",
        href: "https://www2.hm.com/en_us/productpage.1349045001.html",
        image: "https://image.hm.com/assets/hm/53/66/536676886c4e40638d57591c1b84ca5d405d45b2.jpg?imwidth=1260",
        fit: "cover",
      },
      {
        name: "Cooking & dining collection",
        brand: "H&M Home",
        href: "https://www2.hm.com/en_us/home/products/cooking-dining.html",
      },
      {
        name: "Delicate aperitivo glasses",
        brand: "H&M Home",
        detail: "2-pack, clear",
        href: "https://www2.hm.com/en_us/productpage.1315627001.html",
        image: "https://image.hm.com/assets/hm/07/fd/07fd8f331509807e6589880c797015ecfbe45a5a.jpg?imwidth=1260",
        fit: "cover",
      },
      {
        name: "Vintage swan place card holders",
        brand: "MaimaiCollectible on Etsy",
        href: "https://www.etsy.com/listing/4442675680/vintage-swan-shaped-place-card-holders",
        image: "https://i.etsystatic.com/56776182/r/il/6b2e44/7611941488/il_1080xN.7611941488_9vnl.jpg",
        fit: "cover",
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
        image: "https://i.etsystatic.com/12499385/r/il/c20ed5/8616929965/il_1080xN.8616929965_89g4.jpg",
        fit: "cover",
      },
      {
        name: "Vintage swan place card holders",
        brand: "Etsy",
        href: "https://www.etsy.com/listing/4442675680/vintage-swan-shaped-place-card-holders?ref=share_ios_native_control",
        image: "https://i.etsystatic.com/56776182/r/il/6b2e44/7611941488/il_1080xN.7611941488_9vnl.jpg",
        fit: "cover",
      },
      {
        name: "Abstract orchid woven blanket",
        brand: "Etsy",
        href: "https://www.etsy.com/listing/4600990303/abstract-orchid-print-textured-woven?ref=share_ios_native_control",
        image: "https://i.etsystatic.com/16622437/r/il/2b0962/8771184511/il_1080xN.8771184511_q00k.jpg",
        fit: "cover",
      },
      {
        name: "Variety Show (1908)",
        brand: "Ernst Ludwig Kirchner",
        detail: "print, Abigail Bell",
        href: "https://abigailbell.com/collections/portraits/products/kirchner-variety-show-print-1908",
        note: "brings me so much joy",
        staple: true,
        image: "https://abigailbell.com/cdn/shop/files/kirchner-varieteparade-variety-show-lot11-cropped-d2bb72_2.jpg?v=1752240267&width=1024",
        fit: "cover",
      },
      {
        name: "Red Sky at Night",
        brand: "Maria Murphy",
        detail: "print, PSTR Studio",
        href: "https://www.pstrstudio.com/products/maria-murphy-red-sky-at-night",
        image: "https://www.pstrstudio.com/cdn/shop/files/ArtistMariaMurphy25redskyatnight_PSTRstudio_1.jpg?v=1747230229",
        fit: "cover",
      },
      {
        name: "Hand-painted silk bojagi wall hanging",
        brand: "Etsy",
        href: "https://www.etsy.com/listing/1666013777/hand-painted-silk-bojagi-wall-hanging?ref=user_profile",
        image: "https://i.etsystatic.com/23483968/r/il/284846/5707639316/il_1080xN.5707639316_2a3n.jpg",
        fit: "cover",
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
        image: "https://cdn.shopify.com/s/files/1/0270/1082/6274/files/sorrento_backgammon_f_0ce70e14-1726-490a-911a-761f1b1bc807.jpg?v=1757482511",
        fit: "contain",
      },
      {
        name: "Saville backgammon set",
        brand: "Jonathan Adler",
        detail: "orange",
        href: "https://jonathanadler.com/products/saville-backgammon-set-orange-35931",
        image: "https://cdn.shopify.com/s/files/1/0270/1082/6274/files/saville_backgammon_set_c.jpg?v=1784581590",
        fit: "contain",
      },
      {
        name: "Eyes backgammon",
        brand: "The Go-To",
        href: "https://thegoto.com/products/eyes-backgammon?variant=43287218421913",
        note: "on my favorites list",
        image: "https://thegoto.com/cdn/shop/files/EvilEyeBackgammonBoard.webp?v=1690979950",
        fit: "contain",
      },
      {
        name: "Luxury marble backgammon set",
        brand: "Etsy",
        href: "https://etsy.com/listing/1810541011",
        note: "on my favorites list",
        image: "https://i.etsystatic.com/29673539/r/il/6e5909/6401491693/il_1080xN.6401491693_7h3a.jpg",
        fit: "cover",
      },
      {
        name: "Vintage 1983 KEM mallard duck playing cards",
        brand: "eBay",
        detail: "double deck, one-off listing",
        href: "https://www.ebay.com/itm/198084257552",
        note: "very nostalgic to me - I collect decks of cards so anything nostalgic and homey, I like to source them from Ebay or vintage stores",
        staple: true,
        image: "https://i.ebayimg.com/images/g/1bkAAeSwXUpphi9L/s-l1600.jpg",
        fit: "cover",
      },
      {
        name: "Abigail Bell",
        brand: "abigailbell.com",
        detail: "prints & art",
        href: "https://abigailbell.com/",
        note: "a good place to find prints and quality art",
      },
    ],
  },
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
        image: "https://cdn.shopify.com/s/files/1/1342/4137/files/clara-espresso-suede-profile.jpg?v=1767379153",
        fit: "contain",
      },
      {
        name: "Sage green jacquard shoulder bag",
        brand: "Etsy",
        href: "https://www.etsy.com/listing/4610242088/sage-green-jacquard-shoulder-bag-with?ref=share_ios_native_control",
        image: "https://i.etsystatic.com/62843149/r/il/bc7377/8848115033/il_1080xN.8848115033_5p3p.jpg",
        fit: "cover",
      },
      {
        name: "Terry robe",
        brand: "Hommey",
        detail: "ruby",
        href: "https://us.gethommey.com/collections/terry-robes/products/robe-ruby",
        image: "https://us.gethommey.com/cdn/shop/files/251217_HOMMEY_VDAY_CAMPAIGN_AURELIA_TAMARA_1078_1200x1200.jpg?v=1768179492",
        fit: "cover",
      },
      {
        name: "Women's mini t-shirt",
        brand: "UNIQLO",
        detail: "white",
        href: "https://www.uniqlo.com/us/en/products/E465760-000/00?colorDisplayCode=00",
        staple: true,
        image: "https://image.uniqlo.com/UQ/ST3/us/imagesgoods/465760/item/usgoods_00_465760_3x4.jpg",
        fit: "contain",
      },
      {
        name: "Lena chunky mule",
        brand: "Matisse at Lisa Says Gah",
        detail: "studs",
        href: "https://lisasaysgah.com/products/lena-chunky-mule-black-2",
        note: "i have these and they're so FUN!",
        staple: true,
        image: "https://cdn.shopify.com/s/files/1/3044/4744/files/matisse_lena_chunky_mule_studs2.jpg?v=1755724706",
        fit: "contain",
      },
      {
        name: "The Vesper Mule",
        brand: "Margaux",
        detail: "black suede · i'm a size 8.5/9",
        href: "https://margauxny.com/products/the-vesper-mule-black-suede",
        wishlist: true,
        image: "https://cdn.shopify.com/s/files/1/1342/4137/files/vesper-mule-black-suede-profile.jpg?v=1787332243",
        fit: "contain",
      },
      {
        name: "The Colette",
        brand: "Margaux",
        detail: "black nappa & leopard haircalf · i'm a size 8.5/9",
        href: "https://margauxny.com/products/the-colette-black-nappa-and-leopard-haircalf",
        wishlist: true,
        image: "https://cdn.shopify.com/s/files/1/1342/4137/files/colette-slingback-black-nappa-leopard-haircalf-profile.jpg?v=1786468782",
        fit: "contain",
      },
      {
        name: "System Tote 13-inch",
        brand: "Cuyana",
        href: "https://cuyana.com/products/system-tote-13-inch-v2",
        note: "a great work tote",
        staple: true,
        image: "https://cdn.shopify.com/s/files/1/0712/5054/2907/products/FA21_SystemTote13_Caramel_Hero_2977_ABC.jpg?v=1687316861",
        fit: "contain",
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
        note: "i have this and love it",
        staple: true,
        image: "https://www.therabody.com/cdn/shop/files/Theraface-Mask-PLP-Thumbnail-1.png?v=1740016375",
        fit: "contain",
      },
      {
        name: "HD Skin Face Essentials cream palette",
        brand: "Make Up For Ever",
        detail: "palette 1: light to medium",
        href: "https://www.kohls.com/product/prd-6881418/make-up-for-ever-hd-skin-face-essentials-long-lasting-full-face-cream-palette.jsp",
        note: "a perfect go to palette for everyday",
        image: "https://media.kohlsimg.com/is/image/kohls/6881418_Tan_To_Deep?wid=1000&hei=1000&op_sharpen=1",
        fit: "contain",
      },
      {
        name: "Major Headlines blush duo",
        brand: "Patrick Ta",
        detail: "She Goes to the Gym (cool mauve rose)",
        href: "https://patrickta.com/products/creme-powder-blush-duos?variant=52068616733041",
        note: "My go-to shade",
        image: "https://cdn.shopify.com/s/files/1/0099/0602/8608/files/Major-Headlines-Double-Take-Creme-_-Powder-Blush-Duo-She-Goes-to-the-Gym.jpg?v=1787340246",
        fit: "contain",
      },
      {
        name: "Pimple patches",
        brand: "COSRX",
        options: [
          { label: "acne pimple master", href: "https://www.cosrx.com/products/acne-pimple-master-patch" },
          { label: "clear fit master", href: "https://www.cosrx.com/products/clear-fit-master-patch" },
        ],
        image: "https://www.cosrx.com/cdn/shop/files/acne-pimple-master-patch-cosrx-official-1_1200x1200.jpg?v=1724835736",
        fit: "contain",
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
        note: "it's like concrete, truly amazing",
        staple: true,
      },
      {
        name: "Drunk Saffron",
        brand: "Born to Stand Out",
        detail: "eau de parfum",
        href: "https://borntostandout.com/en-us/products/drunk-saffron-test?variant=44887459594434",
        note: "i have this and i love it",
        staple: true,
        image: "https://cdn.shopify.com/s/files/1/0648/7687/1874/files/15.jpg?v=1787707827",
        fit: "contain",
      },
      {
        name: "Lip Butter Balm",
        brand: "Summer Fridays",
        options: [
          { label: "vanilla", href: "https://www.sephora.com/product/P455936?skuId=2495505" },
          { label: "sugar plum", href: "https://www.sephora.com/product/P455936?skuId=2994994" },
        ],
        image: "https://www.sephora.com/productimages/sku/s2495505-main-zoom.jpg",
        fit: "contain",
      },
    ],
  },
  {
    id: "wellness",
    title: "wellness",
    disclosure:
      "I may receive a referral credit if you sign up through my Function Health or Oura link, and may earn a commission through the links marked Amazon affiliate link.",
    tint: "#DDF3E8",
    accent: "#2E7A57",
    items: [
      {
        name: "Function Health",
        href: "https://my.functionhealth.com/signup?code=FH5RD59JDX&_saasquatch=FH5RD59JDX&d=FHREF25",
        kind: "referral",
        staple: true,
        image: "https://www.functionhealth.com/_sanity/images/bmk2ab2m/production/fdccbec11d7118c941a305ac181ccd6bf59faa2c-2400x1260.webp",
        fit: "cover",
      },
      {
        name: "Oura Ring",
        href: "https://ouraring.com/discount/f3e67716b7?utm_source=user&utm_medium=iac_raf&utm_type=alwayson-cvr&utm_campaign=2027RAF&utm_variant=2027_raf_november",
        kind: "referral",
        staple: true,
        image: "https://ourahealth.imgix.net/gift-2026-hero.jpg?auto=format&fit=crop&ar=1:1&w=900&q=70",
        fit: "cover",
      },
      {
        name: "Daily electrolytes",
        brand: "Thorne",
        options: [
          { label: "watermelon (my favorite)", href: "https://www.thorne.com/products/dp/daily-electrolytes-watermelon-flavored-drink-mix" },
          { label: "variety pack", href: "https://www.thorne.com/products/dp/daily-electrolytes-30-stick-variety-pack" },
        ],
        image: "https://d1vo8zfysxy97v.cloudfront.net/media/product/sf908p__v89192ececaf87c3bd9a05107ea8a32c794096ea3.webp",
        fit: "contain",
      },
      {
        name: "Hormonal balance support",
        brand: "Perelel",
        detail: "contains DIM",
        href: "https://link.amazon/B04w8EThA",
        kind: "amazon",
        staple: true,
        note: "helps me with my PMDD + luteal phase",
        image: "https://perelelhealth.com/cdn/shop/files/HormonalBalanceSupport_MainImage.png?v=1793587864",
        fit: "contain",
      },
      {
        name: "Cysteplus (NAC)",
        brand: "Thorne",
        href: "https://link.amazon/B0eONZMCD",
        kind: "amazon",
        staple: true,
      },
      {
        name: "Hair growth supplement",
        brand: "Nutrafol",
        href: "https://link.amazon/B03VEs3B1",
        kind: "amazon",
        staple: true,
      },
    ],
  },
  {
    id: "tech",
    title: "tech",
    disclosure:
      "I may earn a commission through the links marked Amazon affiliate link.",
    tint: "#E3F0EE",
    accent: "#2F6F68",
    items: [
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
        image: "https://www.assets.signify.com/is/image/Signify/046677608576-929004295401-Philips-Hue-WCA-B39-E12-NAM-1p-RTP",
        fit: "contain",
      },
      {
        name: "Smartphone photo printer",
        brand: "Kodak",
        staple: true,
        options: [
          { label: "printer", href: "https://link.amazon/B01paa8sk", kind: "amazon" },
          { label: "refill cartridges", href: "https://link.amazon/B0aegHGcG", kind: "amazon" },
        ],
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
      { name: "Tuesdays with Morrie", brand: "Mitch Albom", href: "https://link.amazon/B06GrpJrZ", kind: "amazon", staple: true },
      {
        name: "Cheap Therapist Says You're Insane",
        brand: "Mark Brennan Rosenberg",
        href: "https://link.amazon/B09dfOS0S",
        kind: "amazon",
        staple: true,
        note: "such a funny book to me",
      },
    ],
  },
];

export const FAVORITES_TOTAL = FAVORITES.reduce((n, c) => n + c.items.length, 0);
