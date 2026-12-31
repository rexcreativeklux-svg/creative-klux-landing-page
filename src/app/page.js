// app/page.js
import "./globals.css";
import Hero from "./components/landing/Hero";
import { PlatformMarquee } from "./components/landing/Platforms";
import FeatureTabs from "./components/landing/FeatureTabs";
import HowKluxWorks from "./components/landing/HowKluxWorks";
import ReplacesTools from "./components/landing/ReplacesTools";
import { OneDashboard } from "./components/landing/Showcase";
import CreativesMarquee from "./components/landing/CreativesMarquee";
import Integrations from "./components/landing/Integrations";
import { ResultsBento } from "./components/landing/Results";
import Testimonials from "./components/landing/Testimonials";
import HowItWorks from "./components/landing/HowItWorks";
import Pricing from "./components/landing/Pricing";
import Faq from "./components/landing/Faq";
import PostEverywhere from "./components/landing/PostEverywhere";
import ResellWhiteLabel from "./components/landing/ResellWhiteLabel";
import DownloadApps from "./components/landing/DownloadApps";
import FinalCta from "./components/landing/FinalCta";
import LandingFooter from "./components/landing/LandingFooter";
import { TIERS } from "./pricing";
import { SITE_URL } from "./site";

/* -----------------------------------------------------------------
   STRUCTURED DATA (JSON-LD) — site-wide metadata lives in layout.js
----------------------------------------------------------------- */

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Creativeklux",
      alternateName: "Creative Klux",
      url: SITE_URL,
      logo: `${SITE_URL}/images/klux-logo-dark.png`,
      email: "support@creativeklux.com",
      parentOrganization: { "@type": "Organization", name: "Netsprin" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Creativeklux",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: "Creativeklux",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: SITE_URL,
      description:
        "The AI that runs your social media and ads. Klux designs your posts, ads, product photos and videos, publishes on every platform, answers every DM and comment, and puts your ad budget behind what works.",
      slogan: "The AI that runs your social media & ads for you.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "AggregateOffer",
        lowPrice: String(Math.min(...TIERS.map((t) => t.packages.lifetime.price))),
        priceCurrency: "USD",
        url: `${SITE_URL}/#deal`,
      },
    },
  ],
};

/* -----------------------------------------------------------------
   PAGE COMPONENT
----------------------------------------------------------------- */
export default function Home() {
  return (
    <div className="font-landing overflow-x-clip bg-white leading-[normal] text-[#0b1220]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <main>
        <PlatformMarquee />
        <ReplacesTools />
        <FeatureTabs />
        <OneDashboard />
        <PostEverywhere />
        <HowKluxWorks />
        <CreativesMarquee />
        <Integrations />
        <ResultsBento />
        <Testimonials />
        <HowItWorks />
        <ResellWhiteLabel />
        <Pricing />
        <Faq />
        <DownloadApps />
        <FinalCta />
      </main>
      <LandingFooter />
    </div>
  );
}
