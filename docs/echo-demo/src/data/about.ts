// About page content, copied from the live About page (Dec 2026). Its photos live in src/assets/about.
import carousel1 from "../assets/about/carousel-1.png";
import carousel2 from "../assets/about/carousel-2.png";
import carousel3 from "../assets/about/carousel-3.png";
import carousel4 from "../assets/about/carousel-4.png";
import carousel5 from "../assets/about/carousel-5.png";
import carousel6 from "../assets/about/carousel-6.png";
import carousel7 from "../assets/about/carousel-7.png";
import story1 from "../assets/about/story-1.jpg";
import story2 from "../assets/about/story-2.jpg";
import story3 from "../assets/about/story-3.jpg";
import story4 from "../assets/about/story-4.jpg";
import journal1 from "../assets/about/journal-1.jpg";
import journal2 from "../assets/about/journal-2.jpg";
import journal3 from "../assets/about/journal-3.jpg";
import journal4 from "../assets/about/journal-4.jpg";

export const photos = [
  { src: carousel1, alt: "Ming at the factory" },
  { src: carousel2, alt: "Ming and a colleague going through yarn samples" },
  { src: carousel3, alt: "The JM Group team at the Dongguan factory" },
  { src: carousel4, alt: "Ming holding knitted cushions" },
  { src: carousel5, alt: "A knitted cushion cover on a sofa" },
  { src: carousel6, alt: "A knitted throw" },
  { src: carousel7, alt: "A knitted bag on a side table" },
];

export const timeline = [
  {
    year: "1946",
    text: "Our story begins in Hong Kong, where my grandfather establishes the family’s first knitwear factory.",
  },
  {
    year: "1985",
    text: "Our family-run knitwear factory moves from Hong Kong to Dongguan, China.",
  },
  {
    year: "2026",
    text: "EchoByJMG is born, bringing our knitting heritage to life under our own name, launching in Denmark.",
  },
];

const clip = (n: number) => `https://www.echobyjmg.com/cdn/shop/t/24/assets/echo-clip-${n}.mp4`;
export const stories = [
  {
    poster: story1,
    title: "From left over yarn",
    text: "The knitting machines warm up before the first shift.",
    place: "Knitting hall",
    time: "0:27",
    video: clip(1),
  },
  {
    poster: story2,
    title: "Cones off the shelf",
    text: "Leftover lambswool pulled for batch HV-2417.",
    place: "Yarn store",
    time: "0:22",
    video: clip(2),
  },
  {
    poster: story3,
    title: "Linking by hand",
    text: "Closing the seams of a cushion cover, stitch by stitch.",
    place: "Linking table",
    time: "0:28",
    video: clip(3),
  },
  {
    poster: story4,
    title: "Select Pompoms",
    text: "Trimming pompoms for the joyful beanie.",
    place: "Finishing",
    time: "0:28",
    video: clip(4),
  },
];

export const journals = [
  {
    image: journal1,
    tag: "From the factory",
    title: "A morning on the factory floor",
    text: "Short film and photos from the knitting hall.",
  },
  {
    image: journal2,
    tag: "Guide",
    title: "What is leftover yarn?",
    text: "Unused yarn left after fashion production, and why it is not recycled fibre.",
  },
  {
    image: journal3,
    tag: "Guide",
    title: "How to choose a knitted blanket",
    text: "Size, weight and yarn, and which one suits a sofa, a bed or a reading chair.",
  },
  {
    image: journal4,
    tag: "Guide",
    title: "How to wash a lambswool blanket",
    text: "Cold water, no wringing and a flat surface to dry.",
  },
];

const png = (key: string) => `/assets/png/${key}.png`;

export const aboutStats = [
  { icon: png("stat-yarn"), figure: "1,744 kg", caption: "Yarn rescued" },
  { icon: png("stat-logo"), figure: "74", caption: "Batches" },
  { icon: png("stat-knit"), figure: "2,940", caption: "Numbered pieces" },
  { icon: png("stat-pillows"), figure: "74", caption: "Available designs" },
];

export const batches = [
  {
    id: "870260203094",
    fibre: ["50% Organic Cotton", "50% Recycled Cotton"],
    weight: "23.5 kg",
    date: "Apr 2025",
  },
  {
    id: "814240528032",
    fibre: ["50% Organic Cotton", "50% Recycled Cotton"],
    weight: "24.5 kg",
    date: "Apr 2025",
  },
  {
    id: "874240413129",
    fibre: ["50% Organic cotton", "50% Recycled cotton"],
    weight: "19 kg",
    date: "Apr 2025",
  },
];
