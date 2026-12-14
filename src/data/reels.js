// Video ads on the home page: one card per industry, with the hook, the demo and the call to action.
// Hospitality, healthcare and retail cards come back once there are clips for them.
export const REELS = [
  { src: "/videos/ai-beauty.mp4", industry: "Consumer brands & D2C", who: "beauty, fashion, jewellery, food, FMCG, lifestyle", format: "UGC unboxings, routines and try-ons", scenes: ["“I've tried six of these. This is the one I reorder.”", "Real hands, real use, day 1 to day 30", "Launch offer, free shipping this week"] },
  { src: "/videos/ai-saas.mp4", industry: "SaaS, apps & tech", who: "software, mobile apps, platforms", format: "Explainer and demo ads", scenes: ["Still exporting reports by hand?", "3-click screen walkthrough", "Live in 10 minutes"] },
  { src: "/videos/ai-services.mp4", industry: "Professional & financial services", who: "consultants, CAs, advisors, legal, education, B2B", format: "Talking-head authority", scenes: ["3 mistakes that cost you clients", "Expert breakdown, captioned", "Free 15-min audit"] },
  { src: "/videos/ai-realestate.mp4", industry: "Real estate & spaces", who: "developers, interiors, architecture, co-working", format: "Walkthrough reels", scenes: ["Sunrise from the 14th floor", "Styled room-by-room walkthrough", "2 & 3 BHK, site visits open"] },
];

// Every clip we have, for the moving work wall
export const CLIPS = [
  { src: "/videos/ai-beauty.mp4", title: "Beauty & wellness", sub: "UGC routines" },
  { src: "/videos/ai-fashion.mp4", title: "Fashion & apparel", sub: "Try-on lookbooks" },
  { src: "/videos/ai-saas.mp4", title: "SaaS & tech", sub: "Dashboard demos" },
  { src: "/videos/ai-services.mp4", title: "Professional services", sub: "Expert breakdowns" },
  { src: "/videos/ai-d2c.mp4", title: "D2C & e-commerce", sub: "360° product spins" },
  { src: "/videos/ai-realestate.mp4", title: "Real estate", sub: "Styled walkthroughs" },
];
