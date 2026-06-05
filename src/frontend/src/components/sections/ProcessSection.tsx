import { processSteps } from "@/data";
import { motion } from "motion/react";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-20 md:py-28 bg-card"
      data-ocid="process.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold gradient-text mb-4">
            Our Development Process
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A proven, systematic approach that delivers results on time and on
            budget
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden md:block relative py-16">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 origin-left"
          />

          <div className="flex justify-between relative">
            {processSteps.map((step, index) => {
              const isAbove = index % 2 === 0;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: isAbove ? -20 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="flex-1 flex flex-col items-center relative group"
                  data-ocid={`process.step.${index + 1}`}
                >
                  {isAbove && (
                    <div className="absolute bottom-10 text-center px-1 w-full">
                      <h3 className="font-semibold text-foreground text-sm mb-1">
                        {step.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed max-w-[130px] mx-auto">
                        {step.description}
                      </p>
                    </div>
                  )}

                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm z-10 shadow-lg shadow-violet-500/30 group-hover:shadow-violet-500/50 group-hover:scale-110 transition-smooth">
                    {step.id}
                  </div>

                  {!isAbove && (
                    <div className="absolute top-10 text-center px-1 w-full">
                      <h3 className="font-semibold text-foreground text-sm mb-1">
                        {step.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed max-w-[130px] mx-auto">
                        {step.description}
                      </p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden relative pl-2">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute left-6 top-2 bottom-2 w-0.5 bg-gradient-to-b from-violet-500 via-blue-500 to-cyan-400 origin-top"
          />

          <div className="space-y-10">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4"
                data-ocid={`process.step.${index + 1}`}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm shrink-0 z-10 shadow-lg shadow-violet-500/30">
                  {step.id}
                </div>
                <div className="pt-2">
                  <h3 className="font-semibold text-foreground mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
