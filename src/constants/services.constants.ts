// Kept out of Services.tsx (a client component) so the server-rendered JSON-LD can read it too.
export const SERVICES = [
  { label: "Creative Direction" },
  { label: "Video Editing" },
  { label: "Graphics Designing" },
  { label: "Web Development" },
  { label: "Social Branding" },
  { label: "Videography" },
] as const;
