import { motion } from "framer-motion";
import { Megaphone, Code2, Palette, Video } from "lucide-react";
import { Reveal } from "./motion";

export const services = [
  {
    icon: Megaphone,
    t: "Digital Marketing & Growth",
    d: "Full-funnel search, paid acquisition, and data-backed growth systems.",
    bullets: [
      "SEO, AEO & GEO Optimization",
      "Performance Paid Ads (Google & Meta)",
      "Social Media Management",
      "Influencer Marketing & Creator Partnerships",
      "Analytics & GTM Tracking",
    ],
  },
  {
    icon: Code2,
    t: "Web & App Development",
    d: "High-converting digital products, storefronts, and custom web applications.",
    bullets: [
      "Custom High-Speed Websites",
      "WordPress & Shopify Stores",
      "Web Applications",
      "UI/UX Engineering & Conversion Optimization",
    ],
  },
  {
    icon: Palette,
    t: "Graphic Design & Brand Identity",
    d: "Distinctive visual systems and high-impact creatives built to stand out.",
    bullets: [
      "Logo Design & Complete Brand Systems",
      "Marketing Collaterals",
      "Ad Creatives",
      "Social Media Kits",
    ],
  },
  {
    icon: Video,
    t: "Video Editing & Content Creation",
    d: "Scroll-stopping motion, storytelling, and copy crafted for retention.",
    bullets: [
      "High-Retention Short-Form Reels/Shorts",
      "Commercial Brand Videos",
      "Motion Graphics",
      "Copywriting & Content Strategy",
    ],
  },
];

export function FinalCta() {
  return (
    <section className="px-6 py-24">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-primary px-8 py-20 text-center text-primary-foreground">
          <motion.div aria-hidden animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute -left-32 -top-32 h-96 w-96 rounded-full border-[40px] border-primary-foreground/10" />
          <h2 className="relative text-4xl font-bold md:text-6xl">Ready to grow your brand?</h2>
          <p className="relative mx-auto mt-4 max-w-lg opacity-80">Get a free audit and a custom growth plan in 48 hours.</p>
          <a href="/contact" className="relative mt-8 inline-block rounded-full bg-background px-8 py-4 font-semibold text-foreground transition-transform hover:scale-105">Let's Talk →</a>
        </div>
      </Reveal>
    </section>
  );
}

