import type { OfferService } from "@/types/offers.types";

// How long after the page loads the offers dialog opens by itself.
export const OFFERS_AUTO_OPEN_DELAY_MS = 2000;

export const OFFERS_CAMPAIGN = {
  title: "The Creative Sale",
  tagline: "Exclusive New Year offers on creative services",
  maxDiscount: 45,
  validity: "25 Dec 2026 - 5 Jan 2027",
} as const;

export const OFFER_SERVICES: OfferService[] = [
  {
    id: "video",
    label: "Video Editing",
    offers: [
      {
        name: "Content Starter Package",
        audience:
          "For startup brands and creators ready to improve their content.",
        originalPrice: 11500,
        price: 6999,
        discount: 40,
        included: [
          "8 professionally edited short-form videos",
          "Professional cuts and transitions",
          "Captions and subtitles",
          "Music and sound design",
          "Basic colour correction",
        ],
        bonus: [
          "2 custom Reel covers",
          "Content direction consultation",
          "Basic content improvement suggestions",
        ],
      },
      {
        name: "The Advantage Package",
        audience:
          "For brands, startups and creators who want more impactful edits and a stronger visual content identity.",
        originalPrice: 23500,
        price: 13999,
        discount: 40,
        included: [
          "10 professionally edited short-form videos",
          "Advanced editing and motion graphics",
          "Professional sound design",
          "Captions and typography",
          "Hook-focused video openings",
          "Consistent visual brand style",
        ],
        bonus: [
          "5 custom Reel covers",
          "Content strategy consultation",
          "3 story promotional adaptations",
          "Hook and content direction suggestions",
        ],
      },
    ],
  },
  {
    id: "web",
    label: "Web Development",
    offers: [
      {
        name: "Digital Starter Package",
        audience:
          "For businesses ready to establish a professional online presence with a website of their own.",
        originalPrice: 14500,
        price: 7999,
        discount: 45,
        included: [
          "1-page responsive website",
          "About, Services and Contact sections",
          "WhatsApp integration",
          "Mobile-friendly design",
          "Enquiry-focused call-to-action",
        ],
        bonus: [
          "Basic SEO setup",
          "Google Maps integration",
          "Social media link integration",
          "Basic website content structure suggestions",
        ],
      },
      {
        name: "Business Connect Package",
        audience:
          "For businesses looking to build a complete and professional website experience.",
        originalPrice: 25000,
        price: 14999,
        discount: 40,
        included: [
          "Up to 5 website pages",
          "Responsive website design",
          "WhatsApp integration",
          "Contact form",
          "Basic SEO",
          "Social media integration",
        ],
        bonus: [
          "Google Maps integration",
          "Basic website speed optimisation",
          "30-day post-launch technical support",
          "Basic website content structure suggestions",
        ],
      },
    ],
  },
  {
    id: "graphic",
    label: "Graphic Designing",
    offers: [
      {
        name: "Visual Starter Offer",
        audience:
          "For businesses ready to create a more consistent and professional social media appearance.",
        originalPrice: 8500,
        price: 5999,
        discount: 29,
        included: [
          "8 custom social media designs",
          "Promotional and informational creatives",
          "Brand colour and typography application",
          "Instagram-ready designs",
        ],
        bonus: [
          "2 additional story designs",
          "Social media profile visual audit",
          "Basic visual consistency suggestions",
        ],
      },
      {
        name: "Visual Authority Package",
        audience:
          "For growing brands that want a stronger, more cohesive and recognisable social media presence.",
        originalPrice: 18500,
        price: 11999,
        discount: 35,
        included: [
          "12 custom social media designs",
          "5 story designs",
          "Promotional and educational creatives",
          "Typography and layout direction",
        ],
        bonus: [
          "3 additional story adaptations",
          "5 reusable branded templates",
          "Creative direction consultation",
          "Basic social media visual improvement suggestions",
        ],
      },
    ],
  },
  {
    id: "branding",
    label: "Branding & Identity",
    offers: [
      {
        name: "Brand Foundation Offer",
        audience:
          "For new businesses ready to build a distinctive and professional brand identity.",
        originalPrice: 10000,
        price: 6999,
        discount: 30,
        included: [
          "Primary logo",
          "Secondary logo variation",
          "Brand colour palette",
          "Typography selection",
          "Basic identity presentation",
          "Logo file exports",
        ],
        bonus: [
          "2 branded social media templates",
          "Brand positioning consultation",
          "Profile image adaptation",
          "Basic brand usage suggestions",
        ],
      },
      {
        name: "Brand Identity Pro Offer",
        audience:
          "For ambitious businesses ready to establish a cohesive, recognisable and professionally developed brand identity.",
        originalPrice: 21500,
        price: 13999,
        discount: 35,
        included: [
          "Primary and secondary logo system",
          "Symbol or monogram",
          "Brand colour palette",
          "Typography system",
          "Brand guidelines",
          "Social media visual direction",
        ],
        bonus: [
          "3 additional branded templates",
          "Brand positioning consultation",
          "Social media profile optimisation suggestions",
          "Brand launch presentation",
        ],
      },
    ],
  },
];
