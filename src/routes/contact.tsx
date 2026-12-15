import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { PageHeader, Reveal } from "@/components/motion";
import { GlobalReach } from "@/components/global-reach";
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [ { title: "Contact — Tech Marketics" }, { name: "description", content: "Book a free strategy call with Tech Marketics and get a custom growth plan." }, { property: "og:title", content: "Contact — Tech Marketics" }, { property: "og:description", content: "Book a free strategy call with Tech Marketics and get a custom growth plan." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" } ] }),
  component: Page,
});
const field = "w-full rounded-2xl border border-input bg-secondary/50 px-5 py-4 outline-none transition-colors focus:border-primary";
const contactDetails = [
  { icon: Mail, text: "techmarketics@gmail.com", href: "mailto:techmarketics@gmail.com" },
  { icon: Phone, text: "+91 90435 71021", href: "tel:+919043571021" },
  { icon: MapPin, text: "Remote · Worldwide" },
];

function Page() {
  const [sent, setSent] = useState(false);
  const [submittedPhone, setSubmittedPhone] = useState("");
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const phone = new FormData(e.currentTarget).get("phone");
    if (typeof phone !== "string") {
      throw new Error("Phone number field is missing from the contact form submission.");
    }
    setSubmittedPhone(phone);
    setSent(true);
  };

  return (<>
    <PageHeader eyebrow="Contact" title="Let us build something big." sub="Tell us about your brand and goals. We reply within 24 hours." />
    <section className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-5">
      <Reveal className="space-y-4 md:col-span-2">
        {contactDetails.map(({ icon: Icon, text, href }) => (
          <div key={text} className="flex items-center gap-4 rounded-3xl glass p-6">
            <div className="rounded-2xl bg-accent p-3 text-accent-foreground"><Icon /></div>
            {href ? <a href={href} className="break-all transition-colors hover:text-primary">{text}</a> : <span>{text}</span>}
          </div>
        ))}
      </Reveal>
      <Reveal delay={0.15} className="md:col-span-3">
        {sent ? (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex h-full flex-col items-center justify-center rounded-3xl glass p-12 text-center"><CheckCircle2 className="h-16 w-16 text-primary" /><h3 className="mt-4 text-2xl font-semibold">Thanks! We will be in touch soon.</h3>{submittedPhone && <p className="mt-2 text-sm text-muted-foreground">We will reach you at {submittedPhone}.</p>}</motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl glass p-8">
            <div className="grid gap-4 md:grid-cols-2"><input required name="name" autoComplete="name" placeholder="Your name" className={field} /><input required name="email" type="email" autoComplete="email" placeholder="Email" className={field} /></div>
            <input name="phone" type="tel" autoComplete="tel" placeholder="Phone number (optional)" className={field} />
            <select name="service" className={field} defaultValue=""><option value="" disabled>Service you need</option><option>SEO</option><option>Social Media</option><option>Influencer Marketing & Creator Partnerships</option><option>Paid Ads</option><option>Branding</option><option>Web Development</option></select>
            <textarea required name="message" rows={5} placeholder="Tell us about your project" className={field} />
            <button className="w-full rounded-full bg-primary py-4 font-semibold text-primary-foreground transition-shadow hover:glow">Send message</button>
          </form>)}
      </Reveal>
    </section>
    <GlobalReach compact /></>);
}
