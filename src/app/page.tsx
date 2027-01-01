import dynamic from "next/dynamic";
import Hero from "@/app/_sections/Hero";
import Header from "@/app/_sections/Header";
import Marquee from "@/app/_sections/Marquee";
import Services from "@/app/_sections/Services";
import { SITE } from "@/constants/site.constants";
import About from "@/app/_sections/About/About";
import HowWeWork from "@/app/_sections/HowWeWork";
import Footer from "@/app/_sections/Footer/Footer";
import WhyChooseUs from "@/app/_sections/WhyChooseUs";
import { RESOURCE_PATHS } from "@/constants/app.constants";
import { SERVICES } from "@/constants/services.constants";
import Testimonials from "@/app/_sections/Testimonials/Testimonials";
import BrandSnapshots from "@/app/_sections/BrandSnapshots/BrandSnapshots";
import FloatingActions from "@/app/_sections/FloatingActions/FloatingActions";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  LINKEDIN_URL,
} from "@/constants/footer.constants";

const FeaturedProjects = dynamic(
  () => import("@/app/_sections/FeaturedProjects/FeaturedProjects")
);

// Structured data for search engines: WebSite gives Google the site name, Organization describes the business.
// No review markup: self-published testimonials don't qualify.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    // alternateName is Google's documented fallback: the lowercase host, so it doesn't pick the parent "Vercel".
    {
      "@type": "WebSite",
      name: SITE.name,
      alternateName: new URL(SITE.url).host,
      url: `${SITE.url}/`,
    },
    {
      "@type": "Organization",
      name: SITE.name,
      url: `${SITE.url}/`,
      logo: `${SITE.url}${RESOURCE_PATHS.logo_without_text}`,
      description: SITE.description,
      email: CONTACT_EMAIL,
      telephone: `+${CONTACT_PHONE}`,
      foundingDate: SITE.foundingYear,
      founder: { "@type": "Person", name: SITE.founder },
      sameAs: [INSTAGRAM_HANDLE, LINKEDIN_URL, FACEBOOK_URL],
      knowsAbout: SERVICES.map((s) => s.label),
    },
  ],
};

export default function Home() {
  return (
      <div className="App" data-testid="madrox-app">
          <Header />
          <main>
              <Hero />
              <About />
              <Marquee testId="marquee-mid" />
              <BrandSnapshots />
              <Services />
              <WhyChooseUs />
              <FeaturedProjects />
              <HowWeWork />
              <Testimonials />
              <Footer />
          </main>
          <FloatingActions />
          <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                  __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
              }}
          />
      </div>
  );
}
