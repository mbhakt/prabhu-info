import { companyStats, whyChooseUs } from "@/data";
import type { CompanyStat, WhyChooseItem } from "@/types";
import {
  Award,
  Headphones,
  Shield,
  Target,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wallet,
  Zap,
  Award,
  Target,
  Headphones,
  Shield,
  TrendingUp,
};

function AnimatedCounter({
  value,
  suffix,
  inView,
}: {
  value: string;
  suffix?: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);
  const numericValue = Number.parseInt(value, 10);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!inView || hasRun.current) return;
    hasRun.current = true;

    const duration = 2000;
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [inView, numericValue]);

  return (
    <span>
      {count}
      {suffix || ""}
    </span>
  );
}

function FeatureCard({
  item,
  index,
}: {
  item: WhyChooseItem;
  index: number;
}) {
  const Icon = iconMap[item.icon] || Award;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-card group p-6 rounded-xl relative overflow-hidden"
    >
      {/* Gradient hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/10 via-[#2563EB]/10 to-[#06B6D4]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        {/* Icon circle */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#2563EB] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-6 h-6 text-white" />
        </div>

        <h3 className="text-lg font-display font-semibold text-foreground mb-2">
          {item.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {item.description}
        </p>

        {item.stat && (
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#7C3AED] to-[#06B6D4]">
              {item.stat}
            </span>
            {item.statLabel && (
              <span className="text-xs text-muted-foreground">
                {item.statLabel}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function StatBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mt-16 glass-card rounded-2xl p-8 md:p-12"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {companyStats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-4xl md:text-5xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4]">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                inView={inView}
              />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function WhyUsSection() {
  return (
    <section
      id="whyus"
      className="relative py-24 md:py-32 bg-background"
      data-ocid="whyus.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Why Choose Prabhu Info
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We don&apos;t just build software — we build business solutions
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item, index) => (
            <FeatureCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* Stats Banner */}
        <StatBanner />
      </div>
    </section>
  );
}
