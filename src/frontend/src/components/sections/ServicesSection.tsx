import { services } from "@/data";
import { ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const iconGradients = [
  "from-[#7C3AED] to-[#2563EB]",
  "from-[#2563EB] to-[#06B6D4]",
  "from-[#06B6D4] to-[#7C3AED]",
  "from-[#7C3AED] to-[#06B6D4]",
  "from-[#2563EB] to-[#7C3AED]",
  "from-[#06B6D4] to-[#2563EB]",
];

function getIcon(name: string): LucideIcon {
  const icon = (Icons as unknown as Record<string, LucideIcon>)[name];
  return icon || Icons.Circle;
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden"
      data-ocid="services.section"
    >
      {/* Decorative background blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-violet-200/30 to-blue-200/30 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-gradient-to-br from-cyan-200/20 to-blue-200/20 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900">
            Our{" "}
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] rounded-full" />
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive software solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, i) => {
            const Icon = getIcon(service.icon);
            const gradient = iconGradients[i % iconGradients.length];

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                custom={i}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  transition: { duration: 0.25 },
                }}
                className="group relative rounded-2xl bg-white/60 backdrop-blur-sm border border-slate-200/60 p-6 shadow-sm hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300"
                data-ocid={`services.item.${i + 1}`}
              >
                {/* Gradient border reveal on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1.5px]">
                  <div className="w-full h-full rounded-2xl bg-white/60 backdrop-blur-sm" />
                </div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 transition-shadow duration-300`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-display font-semibold text-slate-900 mb-2">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                    {service.description}
                  </p>

                  {/* Learn More */}
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7C3AED] group/btn hover:text-[#2563EB] transition-colors duration-200"
                    data-ocid={`services.learn_more.${i + 1}`}
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform duration-200" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
