// Video ads on the home page: one card per industry, with the hook, the demo and the call to action.
// Cards without a src show the script on a plain card; drop an .mp4 in public/videos and add its src to play it.
export const REELS = [
  { src: "/videos/ai-beauty.mp4", industry: "Consumer brands & D2C", who: "beauty, fashion, jewellery, food, FMCG, lifestyle", format: "UGC unboxings, routines and try-ons", scenes: ["“I've tried six of these. This is the one I reorder.”", "Real hands, real use, day 1 to day 30", "Launch offer, free shipping this week"] },
  { src: "/videos/ai-saas.mp4", industry: "SaaS, apps & tech", who: "software, mobile apps, platforms", format: "Explainer and demo ads", scenes: ["Still exporting reports by hand?", "3-click screen walkthrough", "Live in 10 minutes"] },
  { src: "/videos/ai-services.mp4", industry: "Professional & financial services", who: "consultants, CAs, advisors, legal, education, B2B", format: "Talking-head authority", scenes: ["3 mistakes that cost you clients", "Expert breakdown, captioned", "Free 15-min audit"] },
  { src: "/videos/ai-realestate.mp4", industry: "Real estate & spaces", who: "developers, interiors, architecture, co-working", format: "Walkthrough reels", scenes: ["Sunrise from the 14th floor", "Styled room-by-room walkthrough", "2 & 3 BHK, site visits open"] },
  { industry: "Hospitality, stays & venues", who: "hotels, Airbnbs, farmhouses, banquets, cafés, restaurants", format: "Cinematic arrival and experience reels", scenes: ["Check-in at 4. By 4:05, nobody's checking their phone.", "POV from gate to pool to dinner table", "Weekend dates open. Book direct."] },
  { industry: "Healthcare & wellness", who: "hospitals, clinics, diagnostics, wellness centres", format: "Doctor-led explainers and patient-journey stories", scenes: ["3 signs it's time to see a specialist", "Doctor explains on camera, with captions and simple visuals", "Book an OPD slot online"] },
  { industry: "Retail & flagship outlets", who: "flagship stores, showrooms, malls, multi-brand retail", format: "Store-walk reels and launch countdowns that bring people in", scenes: ["We hid something in our new store. The first 50 to find it keep it.", "Handheld walk-through, entrance to checkout", "Now open in your city. Tap for directions."] },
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
