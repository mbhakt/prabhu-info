import { portfolioCategories, projects } from "@/data";
import type { Project } from "@/types";
import { Code2, ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";

const categoryColors: Record<string, string> = {
  "Web Apps": "bg-blue-500/15 text-blue-400 border-blue-500/30",
  "Mobile Apps": "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  "ERP Systems": "bg-violet-500/15 text-violet-400 border-violet-500/30",
  "Billing Software":
    "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  CRM: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  Branding: "bg-rose-500/15 text-rose-400 border-rose-500/30",
};

const projectGradients = [
  "from-violet-600 via-purple-600 to-fuchsia-600",
  "from-blue-600 via-indigo-600 to-violet-600",
  "from-cyan-600 via-blue-600 to-indigo-600",
  "from-emerald-600 via-teal-600 to-cyan-600",
  "from-amber-600 via-orange-600 to-red-600",
  "from-rose-600 via-pink-600 to-fuchsia-600",
  "from-indigo-600 via-blue-600 to-cyan-600",
  "from-teal-600 via-emerald-600 to-green-600",
];

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const gradient = projectGradients[index % projectGradients.length];
  const badgeClass =
    categoryColors[project.category] ||
    "bg-gray-500/15 text-gray-400 border-gray-500/30";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group cursor-pointer"
      onClick={onClick}
      data-ocid={`portfolio.item.${index + 1}`}
    >
      <div className="relative h-full rounded-xl border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/10 hover:border-violet-500/30">
        {/* Image placeholder */}
        <div
          className={`relative h-48 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}
        >
          <div className="absolute inset-0 bg-black/10" />
          <Code2
            className="w-12 h-12 text-white/40 group-hover:scale-110 transition-transform duration-500"
            strokeWidth={1}
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
            <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
              View Details
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeClass}`}
            >
              {project.category}
            </span>
          </div>

          <h3 className="text-lg font-display font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300">
            {project.title}
          </h3>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-muted text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Ghost button */}
          <button
            type="button"
            className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200"
            data-ocid={`portfolio.view_button.${index + 1}`}
          >
            View Project
            <ExternalLink className="ml-1.5 w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const gradient = projectGradients[(project.id - 1) % projectGradients.length];
  const badgeClass =
    categoryColors[project.category] ||
    "bg-gray-500/15 text-gray-400 border-gray-500/30";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      data-ocid="portfolio.dialog"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-gray-900/95 backdrop-blur-xl shadow-2xl"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 text-white/70 hover:bg-white/20 hover:text-white transition-all duration-200"
          data-ocid="portfolio.close_button"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero image */}
        <div
          className={`relative h-56 md:h-64 bg-gradient-to-br ${gradient} flex items-center justify-center`}
        >
          <Code2 className="w-20 h-20 text-white/30" strokeWidth={1} />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-3">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${badgeClass}`}
            >
              {project.category}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            {project.title}
          </h2>

          <p className="text-base text-gray-300 leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-white/10 text-white border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <a
            href={project.liveUrl || "#"}
            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#2563EB] rounded-full hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300 hover:scale-105"
            data-ocid="portfolio.demo_button"
          >
            View Live Demo
            <ExternalLink className="ml-2 w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <section
        id="portfolio"
        ref={ref}
        className="relative py-24 md:py-32 bg-background overflow-hidden"
        data-ocid="portfolio.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              <span className="bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
                Our Work
              </span>
            </h2>
            <p className="mt-5 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              A showcase of premium software solutions we&apos;ve delivered
            </p>
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12 md:mb-16"
          >
            {portfolioCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 md:px-6 py-2 md:py-2.5 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                    isActive
                      ? "text-white shadow-lg"
                      : "text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80"
                  }`}
                  data-ocid={`portfolio.filter.tab.${category.toLowerCase().replace(/\s+/g, "_")}`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-gradient-to-r from-[#7C3AED] to-[#2563EB] rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </motion.div>

          {/* Projects grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
              data-ocid="portfolio.empty_state"
            >
              <p className="text-muted-foreground text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
