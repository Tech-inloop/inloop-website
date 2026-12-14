// Personal LinkedIn URLs — until one is filled in, the button falls back to the Inloop company page
export const COMPANY_LINKEDIN = "https://www.linkedin.com/company/inloop-media/";
export const INSTAGRAM = "https://www.instagram.com/inloop.media";
export const EMAIL = "business@inloopmedia.com";
export const PHONES = [
  { label: "+91 92112 25929", tel: "+919211225929" },
  { label: "+91 84481 70968", tel: "+918448170968" },
];

export const FOUNDERS = [
  {
    name: "Sarthak Garg",
    role: "Founder, AMS Group",
    linkedin: "",
    bio: "Sarthak leads AMS with an execution-first mindset. He focuses on building high-performing teams, driving measurable impact and creating systems that scale.",
    quote: "Strong teams and clear ownership build great companies.",
  },
  {
    name: "Mayank Aggarwal",
    role: "Founder, AMS Group",
    linkedin: "",
    bio: "Mayank brings a balance of strategy and creativity to AMS. He works on brand vision, partnerships and culture, so growth stays thoughtful and sustainable.",
    quote: "When people grow, businesses follow.",
  },
];

export const TEAM = [
  {
    name: "Uditanshu Jayant",
    role: "Co-Founder & Growth Strategist",
    photo: "/images/team/uditanshu.webp",
    linkedin: "https://www.linkedin.com/in/uditanshu-jayant-3459a7195/",
    short: "Leads growth strategy, reads the data and sets direction for every brand we take on.",
    bio: "Leads growth strategy across engagements: reading the data, finding the opportunity and setting the direction for every brand Inloop takes on.",
  },
  {
    name: "Arushi Pant",
    role: "Head of Growth & Partnerships",
    photo: "/images/team/arushi.webp",
    linkedin: "https://www.linkedin.com/in/arushi-panth/",
    short: "Builds the creator, platform and brand partnerships that turn campaigns into compounding results.",
    bio: "Leads growth and partnerships: building the creator, platform and brand relationships that turn campaigns into compounding results.",
  },
  {
    name: "Krrish Garg",
    role: "Co-Founder & Operations Head",
    photo: "/images/team/krrish.webp",
    linkedin: "https://www.linkedin.com/in/krish-garg-467b7a340/",
    short: "Runs operations end to end, so creative, performance and tech ship as one team, on time.",
    bio: "Runs operations end to end, so creative, performance and tech ship as one team, on time, every time.",
  },
];

/** "Uditanshu Jayant, Co-Founder and Growth Strategist at Inloop Media" */
export const altOf = (p) => `${p.name}, ${p.role.replace(/ & /g, " and ")}${/AMS Group/.test(p.role) ? "" : " at Inloop Media"}`;
