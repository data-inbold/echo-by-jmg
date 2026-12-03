// Demo content, copied from the live site (Dec 2026), for every page but About (see about.ts).
// Photos are the design system's (public/assets/img and public/assets/png).

const img = (key: string) => `/assets/img/${key}.jpg`;
const png = (key: string) => `/assets/png/${key}.png`;

export const PRODUCT_URL = "/products/hills-valleys-throw";

export type Product = {
  image: string;
  name: string;
  edition: number;
  price: string;
  href?: string;
};

const product = (key: string, name: string, edition: number, price: string): Product => ({
  image: img(key),
  name,
  edition,
  price,
  href: PRODUCT_URL,
});

export const nav = [
  { label: "Shop", href: "/collections/blankets", menu: true },
  { label: "Gifts", href: "/collections/blankets" },
  { label: "About Us", href: "/pages/about-us", menu: true },
  { label: "Help", href: "/pages/about-us" },
];

// The mobile menu (Dec 2026 design): Shop opens on its editions, its categories and the latest design; About us on its pages
export const menuShop = {
  editions: ["X’mas Collection", "Pillow Talk Sets", "Happy Habitat", "Gift Card"],
  categories: ["Blankets", "Cushion covers", "Bags", "Accessories"],
  latest: { image: "/assets/img/slide-1.jpg", name: "Twisted Rope Knitted Blanket" },
};
export const menuAbout = [
  { label: "About us", href: "/pages/about-us" },
  { label: "The Yarn Passport", href: "/pages/about-us#passport" },
  { label: "Factory & Certificates", href: "/pages/about-us#factory" },
  { label: "Rescued Yarn Tracker", href: "/pages/about-us#numbers" },
  { label: "Stories", href: "/pages/about-us#stories-title" },
];

export const categories = [
  { image: img("cat-blankets"), name: "Blankets", price: "699", href: "/collections/blankets" },
  {
    image: img("cat-cushions"),
    name: "Cushion Covers",
    price: "399",
    href: "/collections/blankets",
  },
  { image: img("cat-bags"), name: "Knitted Bags", price: "369", href: "/collections/blankets" },
  {
    image: img("cat-accessories"),
    name: "Accessories",
    price: "349",
    href: "/collections/blankets",
  },
];

export const collectionTabs = ["Shop all", "Blankets", "Cushion covers", "Bags", "Accessories"];

export const collectionFilters = [
  { title: "Available Stock", type: "checkbox", options: ["In stock (18)", "Out of stock (0)"] },
  {
    title: "Sort",
    type: "radio",
    options: ["Featured", "Best selling", "Price, low to high", "Price, high to low", "Newest"],
  },
];

// Every product once: the lists below pick from here, so a name or price changes in one place
const products = {
  hills: product("p-hills", "Hills & Valleys Knitted Throw", 6, "1,379"),
  twister: product("p-twister", "Twister Rope Knitted Blanket", 40, "1,249"),
  cushionOat: product("p-cushion-oat", "Hills & Valleys Knitted Cushion Cover", 6, "539"),
  tote: product("p-tote", "Cable Rope Knitted Tote", 10, "799"),
  roller: product("p-roller", "Rollercoaster Tracks Knitted Blanket", 30, "1,129"),
  starlight: product("p-starlight", "Starlight Ornament Knitted Throw", 25, "1,039"),
  winter: product("p-winter", "Winter Nest Knitted Blanket", 15, "1,379"),
  willow: product("p-willow", "Willow Lace Knitted Throw", 65, "699"),
  plume: product("p-plume", "Verdant Plume Knitted Throw", 15, "999"),
  heritage: product("p-heritage", "Soft Heritage Baby Cable Knitted Throw", 15, "999"),
  drift: product("p-drift", "Verdant Drift Knitted Throw", 25, "1,239"),
  carousel: product("p-carousel", "Carousel stripes Knitted Throw", 20, "809"),
  sunshine: product("p-sunshine", "Happy Sunshine Knitted Throw", 15, "899"),
  stripey: product("p-stripey", "Stripey Spy Knitted Throw", 65, "1,059"),
  bonjour: product("p-bonjour", "Bonjour Pup Knitted Throw", 35, "1,059"),
  checker: product("p-checker", "Checkerboard Chase Knitted Blanket", 10, "1,079"),
  bubble: product("p-bubble", "Bubble Pop Knitted Blanket", 10, "1,019"),
  lucky: product("p-lucky", "Lucky Arrow Knitted Throw", 30, "1,119"),
  ticket: product("p-ticket", "Ticket Booth Knitted Throw", 30, "1,069"),
  cloud: product("p-cloud", "Cotton Candy Cloud Knitted Throw", 50, "979"),
};

// The search sheet: every product once, and the ones shown before you type
export const searchProducts: Product[] = Object.values(products);
export const searchPopular: Product[] = [
  products.bonjour,
  products.hills,
  products.tote,
  products.cushionOat,
];

export const latest: Product[] = [
  products.hills,
  products.twister,
  products.cushionOat,
  products.tote,
  products.roller,
  products.starlight,
];

// The Blankets collection as the site lists it (Dec 2026): 18 designs, no second page
export const blankets: Product[] = [
  products.hills,
  products.roller,
  products.starlight,
  products.winter,
  products.willow,
  products.plume,
  products.heritage,
  products.drift,
  products.carousel,
  products.twister,
  products.sunshine,
  products.stripey,
  products.bonjour,
  products.checker,
  products.bubble,
  products.lucky,
  products.ticket,
  products.cloud,
];

export const homeSteps = [
  {
    title: "Luxury yarn goes unused",
    text: "From the floor of our family factory, we watch fashion houses leave behind beautiful, premium yarn at the end of every season.",
  },
  {
    title: "We rescue and reimagine",
    text: "We reclaim the leftover yarn, designing and producing strictly around what is available.",
  },
  {
    title: "Traceable and exclusively yours",
    text: 'Every limited-edition piece you purchase will include a custom woven label and a <a class="underline underline-offset-3" href="/pages/about-us#passport">Yarn Passport</a> that details your yarn’s journey.',
  },
];

export const homeStats = [
  { icon: png("stat-logo"), figure: "Since 1946", caption: "To present" },
  { icon: png("stat-yarn"), figure: "1,744 kg", caption: "Yarn rescued" },
  { icon: png("stat-pillows"), figure: "74", caption: "Number of batches" },
  { icon: png("stat-knit"), figure: "0 restocks", caption: "Once sold out" },
];

export const homeReviews = [
  {
    photo: img("review-1"),
    name: "Anna",
    text: "I adore my cushion covers, the cat and dog designs are just too cute! Love the colours.",
    product: { name: "Bonjour Pup Knitted Cushion Cover", image: img("r-pup"), price: "399" },
  },
  {
    photo: img("review-2"),
    name: "Aija",
    text: "So soft, you felt it immediately. It feels like it’s always belonged in the room.",
    product: { name: "Cotton Candy Cloud Knitted Throw", image: img("r-cloud"), price: "979" },
  },
];

export const certificates = [
  { image: png("cert-bsci"), name: "BSCI, Business Social Compliance Initiative" },
  { image: png("cert-ocs100"), name: "Organic 100 Content Standard" },
  { image: png("cert-ocsb"), name: "Organic Blended Content Standard" },
  { image: png("cert-rcs100"), name: "Recycled 100 Claim Standard" },
  { image: png("cert-rcsb"), name: "Recycled Blended Claim Standard" },
];

export const footerColumns = [
  {
    title: "Shop",
    links: ["Blankets", "Cushion covers", "Bags", "Accessories", "Gifts", "Gift card"],
  },
  {
    title: "About",
    links: [
      "About Us",
      "Yarn Passport",
      "Factory & Certificates",
      "Rescued yarn tracker",
      "Stories",
    ],
  },
  {
    title: "Help",
    links: ["Questions & Answers", "Contact us", "Return policy", "Size and care guide"],
  },
];

export const payments = [
  { image: png("pay-visa"), name: "Visa" },
  { image: png("pay-mc"), name: "Mastercard" },
  { image: png("pay-apple"), name: "Apple Pay" },
  { image: png("pay-klarna"), name: "Klarna" },
];

export const legalLinks = ["Terms of Sale", "Privacy Policy", "Cookie Policy", "Company Details"];

export const socialNames = ["Instagram", "Facebook", "Pinterest", "YouTube"];

/* ---- Product page: Hills & Valleys Knitted Throw ---- */
export const pdp = {
  name: products.hills.name,
  price: products.hills.price,
  edition: products.hills.edition,
  left: 6,
  rating: "4.9",
  reviews: 8,
  colours: [
    { name: "Sage green", swatch: img("sw-sage") },
    { name: "Oat", swatch: img("sw-oat") },
  ],
  gallery: ["pdp-1", "pdp-2", "pdp-3", "pdp-4", "pdp-5", "pdp-6", "pdp-7"].map(img),
  ticks: [
    "Order by 14:00 on weekdays for delivery in 1 to 2 working days",
    "Free 14-day returns to our Danish address",
    "No price on the packing slip, ready to give",
  ],
  description: {
    intro:
      "This is the one that stole everyone’s heart. The Hills &amp; Valleys Blanket is a team favourite for a reason. With its calm, grounded palette and rhythmic raised-stripe structure, it brings an understated beauty and soothing texture to any space. Designed to pair with the matching cushion covers, it offers warmth, harmony, and quiet design confidence.",
    features: [
      "Textured knitted stripe pattern with alternating ridges for tactile interest.",
      "Made in a soft, durable Lambswool/Nylon blend; warm yet breathable.",
      "Comes in two nature-inspired shades that fit effortlessly into modern interiors.",
      "Designed for easy layering across the bed, sofa, or lounge chair. Created entirely from surplus yarns — sustainable, stylish, and smart.",
      "Chosen by our team as the all-round winner — timeless, textural, and effortlessly elegant.",
    ],
  },
  set: [
    {
      image: img("x-sage"),
      name: "Hills & Valleys Knitted Cushion Cover-Sage Green",
      edition: 6,
      price: "539",
    },
    {
      image: img("x-oat"),
      name: "Hills & Valleys Knitted Cushion Cover-Oat",
      edition: 6,
      price: "539",
    },
  ],
  dimension: "120cm x 160cm",
  delivery:
    "Free delivery in Denmark in 1 to 2 working days from our Danish warehouse. Free returns within 14 days.",
  faq: [
    {
      q: "Can I choose a specific product number?",
      a: "Even though each piece is numbered by us during production, our fulfillment partner manages the final dispatch. Because of this, we aren’t able to reserve or accept requests for a specific product number.",
    },
    {
      q: "Can you share which fashion houses the yarn come from?",
      a: "To protect our partners’ design rights and confidentiality, we cannot disclose brand names. We do, however, share the yarn’s exact composition, production season, and the total amount rescued.",
    },
    {
      q: "What happens if I lose my Yarn Passport?",
      a: "Not a problem. Your Yarn Passport is digital, so we can resend it to your inbox anytime. Plus, your knit’s woven label will always display its unique edition number as a lasting physical record.",
    },
    {
      q: "Do all products have a passport?",
      a: "Yes. Every EchoByJMG knitted product comes with a digital Yarn Passport, identifying its yarn origin, batch details and limited production quantity. Each piece’s unique number is also woven directly into its label.",
    },
  ],
  reviewsList: [
    {
      name: "Aija",
      text: "So soft, you felt it immediately. It feels like it’s always belonged in the room.",
    },
    {
      name: "Aneta",
      text: "Got the black and white pup cushion cover. It’s super cute, and thicker than I thought, which is good!",
    },
  ],
};
