import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Moon, Sun, Mail, Phone } from "lucide-react";
import brandMark from "@/assets/tech-marketics-logo.png?url";
import { Magnetic } from "./motion";

function BrandLogo({ footer = false }: { footer?: boolean }) {
  const markClass = footer ? "h-14 w-14" : "h-10 w-10";
  const wordmarkClass = footer ? "text-lg" : "text-[13px]";

  return (
    <span className={`inline-flex items-center ${footer ? "gap-3" : "gap-2"}`}>
      <motion.img
        src={brandMark}
        alt=""
        aria-hidden="true"
        className={`${markClass} shrink-0 object-contain`}
        initial={footer ? false : { opacity: 0, scale: 0.7, rotate: -8 }}
        animate={footer ? undefined : { opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.65, delay: 0.35, type: "spring", stiffness: 180, damping: 16 }}
        whileHover={footer ? undefined : { rotate: 6, scale: 1.08, transition: { duration: 0.25 } }}
      />
      <motion.span
        className={`whitespace-nowrap font-bold leading-none text-foreground ${wordmarkClass}`}
        style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
        initial={footer ? false : { opacity: 0, x: -12, filter: "blur(5px)" }}
        animate={footer ? undefined : { opacity: 1, x: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        whileHover={footer ? undefined : { x: 3, transition: { duration: 0.25 } }}
      >
        Tech Marketics<span className="ml-0.5 align-super text-[0.55em]">&trade;</span>
      </motion.span>
    </span>
  );
}

const nav = [
  { to: "/", label: "Home" }, { to: "/services", label: "Service" }, { to: "/work", label: "Work" },
  { to: "/pricing", label: "Price" }, { to: "/about", label: "About" }, { to: "/contact", label: "Contact" }, { to: "/blog", label: "Blogs" },
] as const;

export function CtaButton({ children, to = "/contact", variant = "solid", onClick }: { children: React.ReactNode; to?: "/contact" | "/work" | "/services" | "/pricing"; variant?: "solid" | "ghost"; onClick?: () => void }) {
  return (
    <Magnetic>
      <Link to={to} onClick={onClick} className={variant === "solid"
        ? "group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-shadow hover:glow"
        : "group inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-semibold text-foreground transition-colors hover:border-primary"}>
        {children}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
      </Link>
    </Magnetic>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => { const f = () => setScrolled(window.scrollY > 30); f(); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.remove(theme);
    document.documentElement.classList.add(nextTheme);
    setTheme(nextTheme);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch (error) {
      console.error("Could not save theme preference.", error);
    }
  };
  return (
    <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="fixed inset-x-0 top-4 z-50 px-4">
      <div className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all ${scrolled ? "glass" : ""}`}>
        <Link to="/" aria-label="Tech Marketics home" className="shrink-0"><BrandLogo /></Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n, index) => (
            <motion.div
              key={n.to}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={n.to}
                activeOptions={{ exact: true }}
                className="relative block rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-primary" }}
              >
                <motion.span
                  className="relative block"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  {n.label}
                </motion.span>
              </Link>
            </motion.div>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full glass text-foreground transition-colors hover:border-primary"
          >
            {theme === "dark" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>
          <div className="hidden md:block"><CtaButton>Book a Call</CtaButton></div>
          <button aria-label="Menu" className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto mt-2 flex max-w-6xl flex-col rounded-3xl glass bg-background/90 p-4 md:hidden">
            {nav.map((n, index) => (
              <motion.div
                key={n.to}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={n.to} onClick={() => setOpen(false)} className="block px-3 py-3 text-lg">{n.label}</Link>
              </motion.div>
            ))}
            <div className="px-3 pt-3">
              <CtaButton onClick={() => setOpen(false)}>Book a Call</CtaButton>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border px-6 pb-10 pt-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-2">
          <BrandLogo footer />
          <p className="mt-6 max-w-sm text-muted-foreground">Digital marketing & web development studio helping brands grow faster with data, design and performance.</p>
        </div>
        <div><h4 className="mb-4 font-semibold">Quick Links</h4>{nav.map((n) => <Link key={n.to} to={n.to} className="block py-1 text-muted-foreground hover:text-primary">{n.label}</Link>)}</div>
        <div>
          <h4 className="mb-4 font-semibold">Contact</h4>
          <a href="tel:+919043571021" className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
            <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>+91 90435 71021</span>
          </a>
          <a href="mailto:techmarketics@gmail.com" className="inline-flex max-w-full items-start gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
            <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="break-all">techmarketics@gmail.com</span>
          </a>
        </div>
        <div><h4 className="mb-4 font-semibold">Social</h4>{["Instagram", "LinkedIn", "Facebook", "YouTube"].map((s) => <a key={s} href="#" className="block py-1 text-muted-foreground hover:text-primary">{s}</a>)}</div>
      </div>
      <div className="mx-auto mt-16 max-w-6xl overflow-hidden">
        <p className="select-none whitespace-nowrap text-center font-display text-[14vw] font-bold leading-none text-foreground/5">TECH MARKETICS</p>
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">© 2026 Tech Marketics™. All rights reserved.</p>
    </footer>
  );
}
