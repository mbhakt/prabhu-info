import { industries } from "@/data";
import type { Industry } from "@/types";
import {
  Church,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  type LucideIcon,
  MapPin,
  Package,
  Printer,
  Store,
  Truck,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const iconMap: Record<string, LucideIcon> = {
  Store,
  Truck,
  MapPin,
  Landmark,
  HeartPulse,
  GraduationCap,
  Factory,
  Package,
  Church,
  Printer,
};

const gradientClasses = [
  "from-violet-500 to-fuchsia-500",
  "from-blue-500 to-cyan-500",
  "from-cyan-500 to-teal-500",
  "from-emerald-500 to-green-500",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
  "from-indigo-500 to-violet-500",
  "from-sky-500 to-blue-500",
  "from-teal-500 to-emerald-500",
  "from-orange-500 to-red-500",
];

function IndustryCard({
  industry,
  index,
}: { industry: Industry; index: number }) {
  const Icon = iconMap[industry.icon] || Package;
  const gradient = gradientClasses[index % gradientClasses.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative"
      data-ocid={`solutions.item.${index + 1}`}
    >
      <div className="relative h-full rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-[0_0_30px_rgba(124,58,237,0.15)]">
        {/* Glow border on hover */}
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500/20 via-blue-500/20 to-cyan-500/20 blur-sm" />
        </div>

        <div className="relative z-10">
          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.15, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} shadow-lg mb-5`}
          >
            <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
          </motion.div>

          {/* Title */}
          <h3 className="text-lg font-display font-semibold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-cyan-400 transition-all duration-300">
            {industry.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-400 leading-relaxed">
            {industry.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function IndustriesSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="solutions"
      ref={ref}
      className="relative py-24 md:py-32 bg-gray-900 overflow-hidden"
      data-ocid="solutions.section"
    >
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
              Industry-Specific
            </span>
            <br />
            <span className="text-white">Solutions</span>
          </h2>
          <p className="mt-5 text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Tailored technology for every sector — built to solve real business
            challenges
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {industries.map((industry, index) => (
            <IndustryCard key={industry.id} industry={industry} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
