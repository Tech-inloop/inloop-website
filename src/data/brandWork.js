// The work we've made for each brand, hosted on Cloudinary (cloud "ttndngfd", one folder per brand: inloop/<slug>/).
// New brand? Upload its files to inloop/<slug>/ and add a block below.
//   items: [kind, file, shape]   kind  "i" image · "v" short video · "l" long video (plays with sound when opened)
//                                shape "p" 4:5 post · "s" square · "r" 9:16 reel · "w" 16:9 film
const CDN = "https://res.cloudinary.com/ttndngfd";
const folder = (b, f) => `inloop/${b}/${f}`;

export const workImage = (b, f, w = 640) => `${CDN}/image/upload/f_auto,q_auto,w_${w}/${folder(b, f)}.jpg`;
export const workVideo = (b, f) => `${CDN}/video/upload/q_auto/${folder(b, f)}.mp4`;
export const workPoster = (b, f, w = 640) => `${CDN}/video/upload/so_1,f_auto,q_auto,w_${w}/${folder(b, f)}.jpg`;

const many = (kind, shape, names) => names.map((f) => [kind, f, shape]);

const ALL = [
  {
    slug: "flyball",
    name: "Flyball",
    what: "Microphones and audio gear",
    did: "Product films, creator reels, Amazon ads and YouTube videos",
    items: [
      ["v", "reel-306-pro", "r"], ["v", "amazon-ug-300", "w"], ["v", "reel-ug-500-uhh", "r"], ["l", "film-party-boy", "w"],
      ["v", "reel-slm-520-vl", "r"], ["v", "amazon-ug-900-uhh", "w"], ["v", "reel-ug-900-edit", "r"], ["l", "film-520-vla-dual", "w"],
      ["v", "reel-300-pro", "r"], ["v", "amazon-ug-500-uhh", "w"], ["v", "reel-ug-300", "r"], ["l", "film-slm-120", "w"],
      ["v", "reel-ug-300-pro", "r"], ["v", "amazon-ug-300-pro", "w"], ["v", "reel-ug-900-uhh", "r"], ["l", "film-td5", "w"],
      ["l", "film-ug-900-uhh", "w"], ["l", "film-520-vla-single", "w"], ["l", "film-slm-502-ht", "w"], ["l", "film-ug-900-v1", "w"],
      ["l", "youtube-01", "w"], ["l", "youtube-02", "w"],
    ],
  },
  {
    slug: "moneshrey",
    name: "Monèshrey",
    what: "Beauty and cosmetics",
    did: "Instagram carousels, product creatives and influencer videos",
    items: [...[["v", "ugc-video-1", "r"], ["v", "ugc-video-2", "r"], ["v", "ugc-video-3", "r"]], ...many("i", "p", [
      "b-c2-a6", "a-c3-c1", "b-c3-a2", "a-c1-c2", "c-c1-a3", "b-c2-a7", "a-c3-c2", "b-c3-a4", "a-c1-c1", "c-c1-a4",
      "b-c2-a8", "a-c3-c3", "b-c3-a5", "a-c1-c3", "c-c1-a5", "b-c2-a9", "a-c3-c4", "b-c3-a6", "a-c2-c2", "c-c1-a6",
      "b-c2-a10", "a-c3-c5", "b-c3-a7", "b-c1-a7", "c-c2-a10", "b-c3-a8", "b-c1-a13", "c-c2-a11", "c-c2-a12",
    ])],
  },
  {
    slug: "khuraak",
    name: "Khuraak",
    what: "Supplement store, Amritsar",
    did: "Ad creatives in English and Punjabi",
    items: many("i", "s", [
      "ad1", "ad5", "native-ad1", "ad9", "ad2", "ad12", "native-ad2", "ad6", "ad3", "ad14", "native-ad3",
      "ad7", "ad10", "ad4", "native-ad4", "ad11", "ad8", "ad13", "ad15", "ad16", "ad17",
    ]),
  },
  {
    slug: "rayve",
    name: "House of Rayve",
    what: "Eyewear",
    did: "Campaign posters and a launch reel",
    items: [["i", "post-1", "p"], ["v", "film-1", "r"], ["i", "post-2", "p"], ["i", "post-3", "p"]],
  },
  {
    slug: "evara",
    name: "Evara",
    what: "Luxury wedding and celebration venue",
    did: "Carousels, posts and reels",
    items: [["i", "image-1", "p"], ["v", "video-29", "r"], ["i", "image-2", "p"], ["i", "image-3", "p"], ["v", "video-30", "r"], ["i", "image-4", "p"], ["i", "image-5", "p"], ["v", "video-31", "r"], ["i", "image-6", "p"], ["i", "image-7", "p"], ["v", "video-32", "r"], ["i", "image-8", "p"], ["i", "image-9", "p"], ["v", "video-33", "r"], ["i", "image-10", "p"], ["i", "image-11", "p"], ["v", "video-34", "r"], ["i", "image-12", "p"], ["i", "image-13", "p"], ["v", "video-35", "r"], ["i", "image-14", "p"], ["i", "image-15", "p"], ["v", "video-36", "r"], ["i", "image-16", "p"], ["i", "image-17", "p"], ["i", "image-18", "p"], ["i", "image-19", "p"], ["i", "image-20", "p"], ["i", "image-21", "p"], ["i", "image-22", "p"], ["i", "image-23", "p"], ["i", "image-24", "p"], ["i", "image-25", "p"], ["i", "image-26", "p"], ["i", "image-27", "p"], ["i", "image-28", "p"], ["i", "image-37", "p"], ["i", "image-38", "p"], ["i", "image-39", "p"], ["i", "image-40", "p"], ["i", "image-41", "p"], ["i", "image-42", "p"], ["i", "image-43", "p"], ["i", "image-44", "p"], ["i", "image-45", "p"], ["i", "image-46", "p"], ["i", "image-47", "p"], ["i", "image-48", "p"], ["i", "image-49", "p"]],
  },
  {
    slug: "atmosfere",
    name: "Atmosfere",
    what: "Interior design and build",
    did: "Carousels, posts and founder reels",
    items: [["i", "image-1", "p"], ["v", "video-18", "r"], ["i", "image-2", "p"], ["i", "image-3", "p"], ["v", "video-19", "r"], ["i", "image-4", "p"], ["i", "image-5", "p"], ["i", "image-6", "p"], ["i", "image-7", "p"], ["i", "image-8", "p"], ["i", "image-9", "p"], ["i", "image-10", "p"], ["i", "image-11", "p"], ["i", "image-12", "p"], ["i", "image-13", "p"], ["i", "image-14", "p"], ["i", "image-15", "p"], ["i", "image-16", "p"], ["i", "image-17", "p"], ["i", "image-20", "p"], ["i", "image-21", "p"], ["i", "image-22", "p"]],
  },
  {
    slug: "atmosfere-living",
    name: "Atmosfere Living",
    what: "Home interiors",
    did: "Carousels, posts, stories and reels",
    items: [["i", "image-1", "p"], ["v", "video-6", "r"], ["i", "image-2", "p"], ["i", "image-3", "p"], ["v", "video-7", "r"], ["i", "image-4", "p"], ["i", "image-5", "p"], ["i", "image-8", "p"], ["i", "image-9", "p"], ["i", "image-10", "r"], ["i", "image-11", "r"], ["i", "image-12", "r"], ["i", "image-13", "r"]],
  },
  {
    slug: "transform",
    name: "Transform",
    what: "Performance energy drink",
    did: "Carousels, posts, stories and a reel",
    items: [["i", "image-1", "p"], ["v", "video-4", "r"], ["i", "image-2", "p"], ["i", "image-3", "p"], ["i", "image-5", "p"], ["i", "image-6", "p"], ["i", "image-7", "r"], ["i", "image-8", "r"], ["i", "image-9", "r"], ["i", "image-10", "r"]],
  },
  {
    slug: "feminista",
    name: "Feminista",
    what: "Lifestyle",
    did: "Reels and Instagram carousels",
    items: [["i", "image-6", "p"], ["v", "video-1", "r"], ["i", "image-7", "p"], ["i", "image-8", "p"], ["v", "video-2", "r"], ["i", "image-9", "p"], ["i", "image-10", "p"], ["v", "video-3", "r"], ["i", "image-11", "p"], ["i", "image-12", "p"], ["v", "video-4", "r"], ["i", "image-13", "p"], ["i", "image-14", "p"], ["v", "video-5", "r"], ["i", "image-15", "p"], ["i", "image-16", "p"], ["i", "image-17", "p"], ["i", "image-18", "p"], ["i", "image-19", "p"], ["i", "image-20", "p"]],
  },
  {
    slug: "lume",
    name: "Lume",
    what: "Furniture",
    did: "Product posts",
    items: [["i", "image-1", "p"], ["i", "image-2", "p"], ["i", "image-3", "p"], ["i", "image-4", "p"], ["i", "image-5", "p"], ["i", "image-6", "p"], ["i", "image-7", "p"], ["i", "image-8", "p"], ["i", "image-9", "p"], ["i", "image-10", "p"]],
  },
  {
    slug: "dear-massami",
    name: "Dear Massami",
    what: "Skincare",
    did: "Influencer UGC videos",
    items: [["v", "video-1", "r"], ["v", "video-2", "r"], ["v", "video-3", "r"], ["v", "video-4", "r"]],
  },
  {
    slug: "itc-fiama",
    name: "ITC Fiama",
    what: "Skincare",
    did: "Influencer UGC videos",
    items: [["v", "video-1", "r"], ["v", "video-2", "r"], ["v", "video-3", "r"]],
  },
  {
    slug: "varya",
    name: "Varya",
    what: "Jewellery",
    did: "Influencer UGC videos",
    items: [["v", "video-1", "r"], ["v", "video-2", "r"]],
  },
  {
    slug: "samples",
    name: "Sample creatives",
    what: "Concepts for new brands",
    did: "Ad creatives we made as samples",
    items: [["i", "image-1", "p"], ["i", "image-2", "p"], ["i", "image-3", "p"], ["i", "image-4", "p"], ["i", "image-5", "p"], ["i", "image-6", "p"], ["i", "image-7", "p"], ["i", "image-8", "p"], ["i", "image-9", "p"], ["i", "image-10", "p"], ["i", "image-11", "p"], ["i", "image-12", "p"], ["i", "image-13", "p"], ["i", "image-14", "p"], ["i", "image-15", "p"], ["i", "image-16", "p"], ["i", "image-17", "p"], ["i", "image-18", "p"], ["i", "image-19", "s"], ["i", "image-20", "p"], ["i", "image-21", "s"]],
  },
];

// The order of the brand tabs on the homepage
const ORDER = ["flyball", "evara", "moneshrey", "khuraak", "atmosfere", "atmosfere-living", "transform", "feminista", "rayve", "lume", "dear-massami", "itc-fiama", "varya", "samples"];
export const BRAND_WORK = ORDER.map((slug) => ALL.find((b) => b.slug === slug)).filter(Boolean);
