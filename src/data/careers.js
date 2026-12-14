// Open roles: each has its own page (/careers/<slug>) with JobPosting data for Google Jobs.
// posted = when it went up on the site. Remove a role here when it's filled.
export const ROLES = [
  {
    slug: "performance-marketing-executive",
    title: "Performance Marketing Executive",
    posted: "2026-10-16",
    employmentType: "FULL_TIME",
    team: "Performance",
    mode: "Hybrid",
    experience: "1–3 years running Meta and Google campaigns.",
    summary: "Plan, launch and scale campaigns for fast-growing D2C brands.",
    skills: ["Meta Ads", "Google Ads"],
    responsibilities: [
      "Plan and launch Meta and Google campaigns across the full funnel",
      "Run structured creative tests and scale proven ad sets",
      "Track ROAS, CAC and conversion data and report weekly",
      "Work with creative and content teams on hooks and angles",
    ],
    requirements: [
      "1–3 years of hands-on paid media experience",
      "Strong grasp of Meta Ads Manager and Google Ads",
      "Comfortable with analytics, attribution and spreadsheets",
      "Clear communicator who owns outcomes",
    ],
  },
  {
    slug: "graphic-designer",
    title: "Graphic Designer",
    posted: "2026-10-16",
    employmentType: "FULL_TIME",
    team: "Design & Brand",
    mode: "On-site",
    experience: "1–3 years in brand and social design.",
    summary: "Craft social creatives, ad assets and brand systems that hold a premium bar.",
    skills: ["Figma", "Adobe Creative Cloud"],
    responsibilities: [
      "Design social creatives, ad assets and campaign visuals",
      "Extend brand identity systems across every touchpoint",
      "Explore concepts and variations quickly to find the strongest idea",
      "Keep every asset consistent with brand guidelines",
    ],
    requirements: [
      "1–3 years of design experience with a strong portfolio",
      "Fluency in Figma and Adobe Creative Cloud",
      "A sharp eye for typography, layout and detail",
      "Curiosity about new tools, trends and design workflows",
    ],
  },
  {
    slug: "video-editor",
    title: "Video Editor",
    posted: "2026-10-16",
    employmentType: "FULL_TIME",
    team: "Content & Production",
    mode: "On-site",
    experience: "",
    summary: "Cut short-form reels and ad films that stop the scroll and drive action.",
    skills: ["Premiere Pro", "After Effects"],
    responsibilities: [
      "Edit short-form reels, ads and brand films",
      "Build hooks, pacing and captions for performance",
      "Add motion graphics, sound design and colour grading",
      "Deliver variations for testing across platforms",
    ],
    requirements: [
      "A showreel of short-form and ad edits",
      "Fluency in Premiere Pro and After Effects",
      "Understanding of what makes content stop the scroll",
      "Fast, organised and detail-oriented",
    ],
  },
  {
    slug: "social-media-manager",
    title: "Social Media Manager",
    posted: "2026-10-16",
    employmentType: "FULL_TIME",
    team: "Strategy",
    mode: "Hybrid",
    experience: "2–4 years managing brand accounts.",
    summary: "Own content calendars, community and growth across multiple brands.",
    skills: ["Content strategy", "Analytics"],
    responsibilities: [
      "Own monthly content calendars across multiple brand accounts",
      "Brief designers, editors and creators on content",
      "Manage community engagement and reporting",
      "Turn analytics into next month's content plan",
    ],
    requirements: [
      "2–4 years of social media management experience",
      "Strong content strategy and copywriting skills",
      "Comfort with platform analytics and reporting",
      "Able to juggle multiple brands with clarity",
    ],
  },
];

export const HIRING_STEPS = [
  { t: "Apply", d: "send your profile and the work you're proudest of." },
  { t: "Intro call", d: "a short, honest chat about you and the role." },
  { t: "Craft task", d: "a short brief, close to the real job." },
  { t: "Meet the founders", d: "talk ambition, culture and what's next." },
];

export const getRole = (slug) => ROLES.find((r) => r.slug === slug);
