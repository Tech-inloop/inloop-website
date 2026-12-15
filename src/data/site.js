// The business facts used across the site (footer, contact, Noida page, structured data).
// Still to come from the team: PIN code, office hours and map coordinates — add them here and they show everywhere.
export const SITE_URL = "https://www.inloopmedia.com";
export const SITE_NAME = "Inloop Media";

export const ADDRESS = {
  line: "Inloop Media, H49, H Block, Noida 63, Uttar Pradesh, India",
  street: "H49, H Block, Noida 63",
  city: "Noida",
  region: "Uttar Pradesh",
  country: "IN",
  pin: "",
};
export const OFFICE_HOURS = ""; // e.g. "Monday to Friday, 10 am to 7 pm"
export const OFFICE_HOURS_SCHEMA = ""; // the same for Google, e.g. "Mo-Fr 10:00-19:00"
export const GEO = null; // [latitude, longitude] of the office
export const GOOGLE_PROFILE = ""; // Google Business Profile link, once it's set up

const MAP_QUERY = encodeURIComponent("H49, H Block, Sector 63, Noida, Uttar Pradesh, India");
export const MAP_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
export const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

export const ABOUT_LINE =
  "Inloop Media is a creative and digital marketing agency in Noida, India. We bring branding, content, websites, SEO and performance marketing together for brands built to scale.";

// true = the homepage shows "Coming soon"; false = the full homepage. Every other page is open either way.
// Only the live site shows Coming Soon; on your own computer (npm run dev) you always see the full homepage.
export const COMING_SOON = process.env.NODE_ENV === "production";
