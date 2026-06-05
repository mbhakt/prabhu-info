import {
  Building2,
  Cloud,
  Code2,
  Heart,
  Lightbulb,
  Rocket,
  Smartphone,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  {
    icon: Users,
    title: "Expert Team",
    description:
      "15+ skilled developers, designers, and strategists with deep industry expertise.",
  },
  {
    icon: Heart,
    title: "Client-Focused",
    description:
      "We listen first, then build solutions that truly solve your business challenges.",
  },
  {
    icon: Lightbulb,
    title: "Innovation-Driven",
    description:
      "Cutting-edge technologies and creative thinking power every project we deliver.",
  },
];

const milestones = [
  {
    year: "2015",
    label: "Founded",
    icon: Rocket,
    desc: "Prabhu Info established in Mangalore",
  },
  {
    year: "2017",
    label: "First 50 Clients",
    icon: TrendingUp,
    desc: "Rapid growth across Karnataka",
  },
  {
    year: "2019",
    label: "ERP Launch",
    icon: Building2,
    desc: "First enterprise ERP system deployed",
  },
  {
    year: "2021",
    label: "Mobile Division",
    icon: Smartphone,
    desc: "Cross-platform mobile apps introduced",
  },
  {
    year: "2023",
    label: "Cloud Services",
    icon: Cloud,
    desc: "Cloud-native solutions portfolio",
  },
  {
    year: "2025",
    label: "Present",
    icon: Code2,
    desc: "250+ projects, 180+ happy clients",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden"
      data-ocid="about.section"
    >
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-violet-600/10 via-blue-600/10 to-cyan-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
            About{" "}
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
              Prabhu Info
            </span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] rounded-full" />
        </motion.div>

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column — Text + Highlights */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                Founded in{" "}
                <span className="text-white font-semibold">2015</span> in the
                coastal city of{" "}
                <span className="text-white font-semibold">
                  Mangalore, India
                </span>
                , Prabhu Info has grown into a trusted technology partner for
                businesses across India and beyond.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                With <span className="text-white font-semibold">8+ years</span>{" "}
                of hands-on experience and over{" "}
                <span className="text-white font-semibold">
                  250 successful projects
                </span>
                , we specialize in building software that drives real business
                outcomes — from ERP systems and billing platforms to mobile apps
                and cloud solutions.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Our mission is simple:{" "}
                <span className="text-white font-semibold">
                  empower businesses through smart digital transformation
                </span>
                . We combine technical excellence with a deep understanding of
                your industry to deliver solutions that scale with your growth.
              </p>
            </motion.div>

            {/* Highlight Cards */}
            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  variants={itemVariants}
                  custom={i}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="glass-card p-5 rounded-xl"
                  data-ocid={`about.highlight.${i + 1}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#7C3AED]/20 to-[#2563EB]/20 flex items-center justify-center mb-3">
                    <h.icon className="w-5 h-5 text-[#7C3AED]" />
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-1">
                    {h.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {h.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#7C3AED]/50 via-[#2563EB]/50 to-[#06B6D4]/50" />

            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  variants={itemVariants}
                  custom={i}
                  className="relative flex items-start gap-5 pl-2"
                  data-ocid={`about.milestone.${i + 1}`}
                >
                  {/* Dot */}
                  <div className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#2563EB] flex items-center justify-center shadow-lg shadow-violet-500/30">
                    <m.icon className="w-4 h-4 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-2xl font-display font-bold bg-gradient-to-r from-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent">
                        {m.year}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {m.label}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
