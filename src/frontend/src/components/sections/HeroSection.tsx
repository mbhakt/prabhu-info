import { companyStats } from "@/data";
import type { CompanyStat } from "@/types";
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Shield,
  Smartphone,
  Zap,
} from "lucide-react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";

const floatingIcons = [
  { name: "code", Icon: Code2, delay: 0, x: "85%", y: "15%", size: 44 },
  {
    name: "database",
    Icon: Database,
    delay: 1.2,
    x: "75%",
    y: "55%",
    size: 38,
  },
  { name: "globe", Icon: Globe, delay: 0.6, x: "90%", y: "75%", size: 36 },
  {
    name: "smartphone",
    Icon: Smartphone,
    delay: 1.8,
    x: "70%",
    y: "30%",
    size: 40,
  },
  { name: "layers", Icon: Layers, delay: 2.4, x: "92%", y: "40%", size: 34 },
  { name: "cpu", Icon: Cpu, delay: 0.9, x: "78%", y: "80%", size: 42 },
  { name: "zap", Icon: Zap, delay: 1.5, x: "88%", y: "60%", size: 32 },
  { name: "shield", Icon: Shield, delay: 2.1, x: "82%", y: "90%", size: 36 },
];

function AnimatedCounter({
  stat,
  inView,
}: { stat: CompanyStat; inView: boolean }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, Number.parseInt(stat.value, 10), {
        duration: 2,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [inView, count, stat.value]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {stat.suffix}
    </span>
  );
}

function FloatingIcon({
  Icon,
  delay,
  x,
  y,
  size,
}: {
  Icon: React.ElementType;
  delay: number;
  x: string;
  y: string;
  size: number;
}) {
  return (
    <motion.div
      className="absolute hidden lg:flex items-center justify-center rounded-full glass-card"
      style={{
        left: x,
        top: y,
        width: size + 24,
        height: size + 24,
      }}
      initial={{ opacity: 0, x: 60, scale: 0.5 }}
      animate={{
        opacity: 1,
        x: 0,
        scale: 1,
        y: [0, -14, 0, 10, 0],
      }}
      transition={{
        opacity: { duration: 0.8, delay },
        x: { duration: 0.8, delay, ease: "easeOut" },
        scale: { duration: 0.8, delay },
        y: {
          duration: 4 + Math.random() * 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: delay + 0.5,
        },
      }}
    >
      <Icon size={size} className="text-[#7C3AED]" strokeWidth={1.5} />
    </motion.div>
  );
}

export function HeroSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" });

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="home.section"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[#0a0a0f]">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "linear-gradient(135deg, #1a0b2e 0%, #0f172a 50%, #0a1628 100%)",
              "linear-gradient(135deg, #0f172a 0%, #1a0b2e 50%, #0a1628 100%)",
              "linear-gradient(135deg, #0a1628 0%, #0f172a 50%, #1a0b2e 100%)",
              "linear-gradient(135deg, #1a0b2e 0%, #0f172a 50%, #0a1628 100%)",
            ],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        {/* Gradient orbs */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
          style={{ background: "#7C3AED", top: "-10%", left: "-5%" }}
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full opacity-15 blur-[100px]"
          style={{ background: "#2563EB", bottom: "-5%", right: "-5%" }}
          animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full opacity-10 blur-[90px]"
          style={{ background: "#06B6D4", top: "40%", left: "50%" }}
          animate={{ x: [0, 20, 0], y: [0, -25, 0] }}
          transition={{
            duration: 9,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating tech icons */}
      {floatingIcons.map((icon) => (
        <FloatingIcon key={icon.name} {...icon} />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="text-center">
          {/* Brand tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
            <span className="text-sm font-medium text-white/80">
              Prabhu Info — Software Development Company, Mangalore
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight"
          >
            <span className="text-white">Transforming Businesses</span>
            <br />
            <span className="text-white">Through </span>
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
              Smart Digital
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
              Solutions
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed"
          >
            We build powerful software, websites, mobile apps, ERP systems, and
            digital platforms that help businesses grow faster and smarter.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB] shadow-lg shadow-[#7C3AED]/25 hover:shadow-xl hover:shadow-[#7C3AED]/40 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              data-ocid="hero.start_project_button"
            >
              Start Your Project
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.button>
            <motion.button
              type="button"
              onClick={() => scrollTo("#services")}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-full border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/30 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              data-ocid="hero.view_services_button"
            >
              View Our Services
              <ChevronDown
                size={18}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </motion.button>
          </motion.div>

          {/* Animated Stats */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 sm:mt-20"
          >
            <div className="inline-flex flex-wrap justify-center gap-3 sm:gap-4">
              {companyStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={statsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="glass-card px-6 py-4 sm:px-8 sm:py-5 min-w-[140px] sm:min-w-[160px] text-center"
                >
                  <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
                    <AnimatedCounter stat={stat} inView={statsInView} />
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-white/50 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
