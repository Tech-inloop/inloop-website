// Video ads on the home page: one card per industry, with real clips from our brands (on Cloudinary).
// Hospitality, healthcare and retail cards come back once there are clips for them.
const V = "https://res.cloudinary.com/ttndngfd/video/upload/q_auto/inloop/";
export const REELS = [
  { src: `${V}moneshrey/ugc-video-1.mp4`, industry: "Consumer brands & D2C", who: "beauty, fashion, jewellery, food, FMCG, lifestyle", format: "Creator videos for Monèshrey", scenes: ["A creator tries the product on camera", "Close-ups of real use", "Shop link in the caption"] },
  { src: `${V}flyball/film-slm-120.mp4`, industry: "Consumer tech & gadgets", who: "electronics, audio gear, apps", format: "Creator reviews for Flyball", scenes: ["Talks straight to camera", "Shows the product working", "Buy on Amazon"] },
  { src: `${V}atmosfere/video-18.mp4`, industry: "Professional services", who: "architects, consultants, advisors, B2B", format: "Project films for Atmosfere", scenes: ["A new destination.", "From the plan to the finished building", "Talk to the studio"] },
  { src: `${V}atmosfere/video-19.mp4`, industry: "Real estate & spaces", who: "developers, interiors, architecture", format: "Site story reels for Atmosfere", scenes: ["One decision. A new direction.", "Walking the site", "Book a visit"] },
];

// Every clip we have, for the moving work wall
export const CLIPS = [
  { src: `${V}moneshrey/ugc-video-1.mp4`, title: "Monèshrey", sub: "Creator video" },
  { src: "/videos/ai-fashion.mp4", title: "Fashion & apparel", sub: "Production shoot" },
  { src: `${V}flyball/film-slm-120.mp4`, title: "Flyball", sub: "Creator review" },
  { src: `${V}atmosfere/video-18.mp4`, title: "Atmosfere", sub: "Project film" },
  { src: `${V}transform/video-4.mp4`, title: "Transform", sub: "Product reel" },
  { src: `${V}evara/video-29.mp4`, title: "Evara", sub: "Venue reel" },
];
