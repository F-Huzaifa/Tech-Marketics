import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/motion";
import { FinalCta } from "@/components/sections";
import { WorkMockup, type WorkProjectName } from "@/components/work-mockups";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Our Work — Tech Marketics" },
      { name: "description", content: "Case studies and projects: websites, campaigns and brands Tech Marketics helped grow." },
      { property: "og:title", content: "Our Work — Tech Marketics" },
      { property: "og:description", content: "Case studies and projects: websites, campaigns and brands Tech Marketics helped grow." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

type Pillar =
  | "Digital Marketing"
  | "Web & App Development"
  | "Graphic Design & Branding"
  | "Video Editing & Content";
type WorkFilter = "All" | Pillar;

const filters: WorkFilter[] = [
  "All",
  "Digital Marketing",
  "Web & App Development",
  "Graphic Design & Branding",
  "Video Editing & Content",
];

const projects: { name: WorkProjectName; category: Pillar; result: string }[] = [
  { name: "Nexora", category: "Web & App Development", result: "+210% conversions" },
  { name: "Orbit", category: "Digital Marketing", result: "6.8x ROAS" },
  { name: "Pulse", category: "Graphic Design & Branding", result: "Full rebrand" },
  { name: "Cloudly", category: "Digital Marketing", result: "#1 for 40 keywords" },
  { name: "Rise", category: "Video Editing & Content", result: "500K followers" },
  { name: "Trace", category: "Web & App Development", result: "$2M revenue" },
  { name: "Veloce", category: "Graphic Design & Branding", result: "Campaign launch" },
  { name: "Kinetix", category: "Video Editing & Content", result: "Brand film" },
];

function Page() {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>("All");
  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Work that moves the needle." sub="A few of the brands we have helped grow, launch and scale." />
      <section aria-label="Portfolio projects" className="mx-auto max-w-6xl px-6 pb-6">
        <div role="group" aria-label="Filter projects by service" className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
                activeFilter === filter
                  ? "border-primary bg-primary font-semibold text-primary-foreground"
                  : "glass text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.name}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-3xl glass transition-shadow duration-300 hover:border-primary/50 hover:shadow-[var(--glow)]"
              >
                <motion.a href="#" whileHover={{ y: -4 }} className="block">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <WorkMockup project={project.name} />
                    <span className="absolute right-4 top-4 rounded-full bg-primary p-2.5 text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
                    <div className="flex min-w-0 flex-wrap items-center gap-3">
                      <h3 className="text-xl font-semibold">{project.name}</h3>
                      <span className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-muted-foreground">
                        {project.category}
                      </span>
                    </div>
                    <span className="rounded-full bg-primary/15 px-3 py-1.5 text-sm font-semibold text-primary">
                      {project.result}
                    </span>
                  </div>
                </motion.a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="sr-only" aria-live="polite">
          Showing {filteredProjects.length} projects
        </p>
      </section>
      <FinalCta />
    </>
  );
}
