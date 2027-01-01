// Site-wide facts used by the metadata, JSON-LD, robots.txt and sitemap.xml.
export const SITE = {
  name: "Madrox Visuals",
  // Production origin, no trailing slash. Change it here when the domain changes.
  // Not portfolio-madrox-visuals.vercel.app: Vercel serves that address with "noindex".
  url: "https://madrox-visuals.vercel.app",
  title: "Madrox Visuals | Video Editing, Graphic Design & Branding",
  description:
    "Madrox Visuals is a creative brand from India offering video editing, graphic design, branding, videography and web development for businesses and creators.",
  foundingYear: "2024",
  founder: "Mohit Dhanorkar",
} as const;
