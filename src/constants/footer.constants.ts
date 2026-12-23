import React from "react";
import type { IconType } from "react-icons";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa6";

export const CONTACT_PHONE = "919034428355";
export const WHATSAPP_URL = `https://wa.me/${CONTACT_PHONE}`;
export const CONTACT_EMAIL = "madroxvisuals@gmail.com";
export const INSTAGRAM_HANDLE = "https://instagram.com/madrox.visuals";
export const LINKEDIN_URL = "https://www.linkedin.com/company/madrox-visuals";
export const FACEBOOK_URL =
  "https://www.facebook.com/people/Madrox-Visuals/61593803070337/";

export interface SocialLink {
  label: string;
  href: string;
  testId: string;
  external?: boolean;
  Icon: IconType;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Call",
    href: `tel:+${CONTACT_PHONE}`,
    Icon: FaPhone,
    testId: "cta-phone",
  },
  {
    label: "WhatsApp",
    href: WHATSAPP_URL,
    Icon: FaWhatsapp,
    testId: "cta-whatsapp",
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${CONTACT_EMAIL}`,
    Icon: FaEnvelope,
    testId: "cta-email",
  },
  {
    label: "Instagram",
    href: `${INSTAGRAM_HANDLE}`,
    Icon: FaInstagram,
    testId: "cta-instagram",
    external: true,
  },
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    Icon: FaLinkedinIn,
    testId: "cta-linkedin",
    external: true,
  },
  {
    label: "Facebook",
    href: FACEBOOK_URL,
    Icon: FaFacebookF,
    testId: "cta-facebook",
    external: true,
  },
];

export const AURA_STYLE: React.CSSProperties = {
  background:
    "radial-gradient(700px 500px at 50% 55%, rgba(232,185,35,0.10), transparent 70%)",
};

export const GOLD_DOT_STYLE: React.CSSProperties = {
  background: "var(--madrox-gold)",
};

export const HEADLINE_STYLE: React.CSSProperties = { letterSpacing: "-0.02em" };

export const VIEWPORT_ONCE = { once: true } as const;
export const VIEWPORT_ONCE_AMOUNT_15 = { once: true, amount: 0.15 } as const;

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const micronavMotion = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_ONCE,
  transition: { duration: 0.8 },
};

export const letsCreateMotion = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_ONCE,
  transition: { duration: 1.0, ease: EASE_OUT, delay: 0.1 },
};

export const headlineMotion = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_ONCE_AMOUNT_15,
  transition: { duration: 1.1, ease: EASE_OUT, delay: 0.2 },
};

export const contactRowMotion = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_ONCE,
  transition: { duration: 0.9, delay: 0.4 },
};

export const inputStyle: React.CSSProperties = {
  width: "100%",
  marginTop: 10,
  background: "var(--mx-black)",
  color: "var(--mx-white)",
  border: "1px solid var(--mx-hairline)",
  borderRadius: 4,
  fontFamily: "Inter, sans-serif",
  fontSize: 14,
  padding: "12px 14px",
  outline: "none",
};
