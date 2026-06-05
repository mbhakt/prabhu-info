import { technologies } from "@/data";
import type { Technology } from "@/types";
import {
  Aperture,
  Atom,
  Bot,
  Box,
  Database,
  FileCode,
  Leaf,
  Server,
  Smartphone,
  Triangle,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Atom,
  Aperture,
  Triangle,
  Server,
  FileCode,
  Box,
  Database,
  Leaf,
  Smartphone,
  Bot,
};

function TechBadge({ tech }: { tech: Technology }) {
  const Icon = iconMap[tech.icon] || Atom;
  return (
    <div className="tech-badge group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 hover:border-[#7C3AED]/50 hover:shadow-[0_0_20px_rgba(124,58,237,0.25)] hover:bg-white/10 cursor-default shrink-0">
      <Icon className="w-5 h-5 text-[#7C3AED] group-hover:text-[#06B6D4] transition-colors duration-300" />
      <span className="text-sm font-medium text-foreground/90 whitespace-nowrap">
        {tech.name}
      </span>
    </div>
  );
}

function MarqueeRow({
  items,
  direction = "left",
  speed = 30,
}: {
  items: Technology[];
  direction?: "left" | "right";
  speed?: number;
}) {
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee-container overflow-hidden py-2">
      <div
        className={`marquee-track flex gap-4 ${direction === "right" ? "animate-marquee-right" : "animate-marquee-left"}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((tech, i) => (
          <TechBadge key={`${tech.id}-${i}`} tech={tech} />
        ))}
      </div>
    </div>
  );
}

function CategoryCard({
  title,
  items,
}: {
  title: string;
  items: Technology[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6 rounded-xl"
    >
      <h4 className="text-lg font-display font-semibold mb-4 text-foreground">
        {title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {items.map((tech) => {
          const Icon = iconMap[tech.icon] || Atom;
          return (
            <div
              key={tech.id}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-foreground/80 hover:border-[#2563EB]/40 hover:bg-white/10 transition-all duration-200"
            >
              <Icon className="w-3.5 h-3.5 text-[#2563EB]" />
              {tech.name}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export function TechStackSection() {
  const frontendTech = technologies.filter((t) => t.category === "Frontend");
  const backendTech = technologies.filter(
    (t) => t.category === "Backend" || t.category === "Database",
  );
  const mobileTech = technologies.filter((t) => t.category === "Mobile");

  return (
    <section
      id="technologies"
      className="relative py-24 md:py-32 bg-[#0a0a0f] overflow-hidden"
      data-ocid="technologies.section"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#7C3AED]/5 via-transparent to-[#06B6D4]/5 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4]">
              Technologies We Master
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge tech stack that powers enterprise-grade applications
          </p>
        </motion.div>

        {/* Marquee Rows */}
        <div className="space-y-3 mb-16">
          <MarqueeRow items={frontendTech} direction="left" speed={25} />
          <MarqueeRow items={backendTech} direction="right" speed={35} />
          <MarqueeRow items={mobileTech} direction="left" speed={20} />
        </div>

        {/* Categorized Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CategoryCard title="Frontend" items={frontendTech} />
          <CategoryCard
            title="Backend"
            items={technologies.filter((t) => t.category === "Backend")}
          />
          <CategoryCard
            title="Database"
            items={technologies.filter((t) => t.category === "Database")}
          />
          <CategoryCard title="Mobile" items={mobileTech} />
        </div>
      </div>
    </section>
  );
}
