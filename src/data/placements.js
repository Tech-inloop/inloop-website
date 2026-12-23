// Where each photo and clip appears on the site. The rule: one piece of work, one place, so no visitor sees
// the same thing twice. Before you add one, search this file (and reels.js, posts.js, caseStudies.js) for it.
// Pieces are named "brand/file", as in src/data/brandWork.js. Website screenshots live on the Work page
// (src/data/websites.js); /images/websites/parts/ has other parts of those sites for everywhere else.
const CDN = "https://res.cloudinary.com/ttndngfd";
// Files named "ig-…" came from the brand's Instagram and sit in public/images/work and public/videos/work
export const isLocal = (f) => f.includes("/ig-");
export const photo = (f, w = 640) => isLocal(f) ? `/images/work/${f}.webp` : `${CDN}/image/upload/f_auto,q_auto,w_${w}/inloop/${f}.jpg`;
/** An 8 second cut without sound, starting at second `from` */
export const clip = (f, w = 480, from = 0) => isLocal(f) ? `/videos/work/${f}.mp4` : `${CDN}/video/upload/q_auto:eco,w_${w},so_${from},du_8,ac_none/inloop/${f}.mp4`;
const part = (f) => `/images/websites/parts/${f}.webp`;

const post = (f, title, sub) => ({ kind: "post", src: photo(f, 560), title, sub });
const reel = (f, title, sub, from) => ({ kind: "reel", src: clip(f, 480, from), title, sub });

/** The two moving walls: homepage intro and the top of the Work page */
export const WALLS = {
  home: [
    post("evara/image-25", "Evara", "Venue post"), reel("dear-massami/video-2", "Dear Massami", "Influencer video"), post("lume/image-9", "Lume", "Product post"),
    reel("feminista/video-1", "Feminista", "Instagram reel"), post("khuraak/ad15", "Khuraak", "Ad creative"), post("moneshrey/c-c1-a3", "Monèshrey", "Instagram carousel"),
    post("atmosfere/image-11", "Atmosfere", "Instagram post"), reel("flyball/reel-300-pro", "Flyball", "Product reel"), post("feminista/image-8", "Feminista", "Instagram carousel"),
    reel("evara/video-33", "Evara", "Venue reel", 6), post("atmosfere-living/ig-soul", "Atmosfere Living", "Launch post"), post("lume/image-4", "Lume", "Product post"),
    post("evara/image-43", "Evara", "Venue post"), reel("itc-fiama/video-3", "ITC Fiama", "Influencer video"), post("moneshrey/a-c3-c5", "Monèshrey", "Instagram post"),
    reel("moneshrey/ugc-video-3", "Monèshrey", "Creator video"),
  ],
  work: [
    post("lume/image-1", "Lume", "Product post"), reel("flyball/reel-ug-500-uhh", "Flyball", "Product reel"), post("khuraak/native-ad4", "Khuraak", "Punjabi ad"),
    reel("evara/video-31", "Evara", "Venue reel", 2), post("moneshrey/c-c1-a5", "Monèshrey", "Instagram carousel"), post("feminista/image-16", "Feminista", "Instagram carousel"),
    post("evara/image-47", "Evara", "Venue post"), reel("dear-massami/video-4", "Dear Massami", "Influencer video"), post("atmosfere/image-2", "Atmosfere", "Instagram post"),
    reel("flyball/reel-ug-300", "Flyball", "Creator reel"), post("lume/image-10", "Lume", "Product post"), post("evara/image-42", "Evara", "Venue post"),
    post("moneshrey/a-c3-c4", "Monèshrey", "Instagram post"), reel("itc-fiama/video-2", "ITC Fiama", "Influencer video"), post("atmosfere-living/ig-care", "Atmosfere Living", "Instagram post"),
    reel("flyball/reel-ug-300-pro", "Flyball", "Product reel"),
  ],
};

/** The little scenes on the service cards show in two places (homepage, each service's page), each with its own work */
export const SCENE_MEDIA = {
  home: {
    social: ["feminista/image-10", "feminista/image-17", "feminista/image-18", "feminista/image-20"].map((f) => photo(f, 800)),
    content: clip("dear-massami/video-1", 640),
    creators: ["/images/services/model.webp", photo("transform/image-6"), photo("moneshrey/b-c2-a7")],
    shots: ["moneshrey/c-c1-a6", "moneshrey/b-c1-a13", "moneshrey/b-c2-a9"].map((f) => photo(f)),
    site: part("travelteasing"),
    ads: ["moneshrey/b-c3-a2", "moneshrey/b-c3-a4", "moneshrey/b-c3-a6", "moneshrey/b-c3-a5"].map((f) => photo(f)),
    event: clip("evara/video-36", 640, 4),
    posters: ["/images/services/pack.webp", "/images/services/drip.webp"],
    campaign: photo("feminista/image-7", 1080),
  },
  page: {
    social: ["khuraak/ad2", "khuraak/ad10", "khuraak/ad13", "khuraak/ad16"].map((f) => photo(f, 800)),
    content: clip("varya/video-1", 640),
    creators: [photo("khuraak/native-ad3"), photo("atmosfere-living/image-2"), photo("khuraak/ad4")],
    shots: ["moneshrey/a-c1-c1", "moneshrey/a-c1-c3", "moneshrey/a-c2-c2"].map((f) => photo(f)),
    site: part("shankara"),
    ads: ["transform/image-1", "transform/image-10", "transform/image-7", "transform/image-8"].map((f) => photo(f)),
    event: clip("evara/video-34", 640, 4),
    posters: [photo("moneshrey/c-c2-a11", 1080), photo("moneshrey/c-c2-a12", 1080)],
    campaign: photo("moneshrey/b-c2-a8", 1080),
  },
};
