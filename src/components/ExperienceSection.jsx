import { useRef } from "react";
import { MotionConfig, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Machine Learning Intern",
    institution: "National Institute of Technology (NIT), Patna",
    description:
      "Designed a two-stage XGBoost intrusion detection system using the UNSW-NB15 dataset, improving DoS recall from 10% to 38%. Applied Optuna for hyperparameter tuning, SHAP for model interpretability, and deployed a Streamlit application for real-time and batch predictions.",
    duration: "Jun 2026 – Jul 2026",
  },
  {
    title: "Web Development Intern",
    institution: "Student Research Forum (SRF), SMIT",
    description:
      "Built and deployed a personal portfolio website and a to-do application using React and Tailwind CSS. Developed responsive interfaces, reusable components, and replicated production-grade UI layouts with attention to visual detail.",
    duration: "May 2025 – Jul 2025",
  },
  {
    title: "AI & Data Analytics Intern",
    institution: "Edunet Foundation",
    description:
      "Developed and deployed a Multi-Output Random Forest Regressor to predict multiple water quality parameters simultaneously, supporting pollutant monitoring and contamination flagging through data-driven analysis.",
    duration: "Jun 2025 – Jul 2025",
  },
];

const reached = { once: false, margin: "10000px 0px -45% 0px" };

export const ExperienceSection = () => {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 55%", "end 55%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const position = useTransform(smooth, [0, 1], ["0%", "100%"]);
  const heading = useTransform(smooth, [0.9, 0.98], [135, -45]);

  return (
    <MotionConfig reducedMotion="user">
      <section id="experience" className="py-16 sm:py-20 md:py-24 px-4 relative">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-12 text-center">
            My <span className="text-primary">Experience</span>
          </h2>

          <div ref={trackRef} className="relative ml-4 pl-9 sm:pl-12 space-y-10">
            <div aria-hidden="true" className="absolute left-0 top-0 bottom-14 w-0.5 bg-primary/20">
              <motion.div style={{ height: position }} className="w-full bg-linear-to-b from-primary/20 to-primary shadow-[0_0_12px_#8b5cf6]" />
              <motion.div style={{ top: position }} className="absolute left-1/2 z-10">
                <span className="block -translate-x-1/2 -translate-y-1/2 text-2xl">
                  <motion.span style={{ rotate: heading }} className="block drop-shadow-[0_0_10px_#8b5cf6]">🚀</motion.span>
                </span>
              </motion.div>
            </div>

            {experiences.map((exp) => (
              <motion.div key={exp.institution} initial="waiting" whileInView="lit" viewport={reached} className="relative">
                <motion.span
                  aria-hidden="true"
                  variants={{
                    waiting: { scale: 0.8, backgroundColor: "#1e1b4b", boxShadow: "0 0 0px #8b5cf6" },
                    lit: { scale: 1.15, backgroundColor: "#8b5cf6", boxShadow: "0 0 22px #8b5cf6" },
                  }}
                  className="absolute -left-[3.2rem] sm:-left-[3.95rem] top-3 flex h-8 w-8 items-center justify-center rounded-full border border-primary text-white"
                >
                  <Briefcase className="h-4 w-4" />
                </motion.span>

                <motion.div
                  variants={{ waiting: { opacity: 0.35, x: 40 }, lit: { opacity: 1, x: 0 } }}
                  transition={{ type: "spring", stiffness: 120, damping: 16 }}
                  className="rounded-xl border border-primary/30 bg-card p-5 text-left shadow-md hover:border-primary hover:shadow-[0_0_30px_rgba(139,92,246,0.35)]"
                >
                  <p className="inline-block rounded-full bg-primary/15 px-3 py-0.5 font-mono text-xs text-primary mb-3">{exp.duration}</p>
                  <h3 className="text-lg sm:text-xl font-semibold leading-tight">{exp.title}</h3>
                  <p className="text-sm text-primary/90">{exp.institution}</p>
                  <p className="text-foreground/70 text-sm sm:text-base mt-2 leading-relaxed">{exp.description}</p>
                </motion.div>
              </motion.div>
            ))}

            <motion.div initial="waiting" whileInView="lit" viewport={{ once: false, amount: 0.8 }} className="relative h-28">
              <motion.span
                aria-hidden="true"
                variants={{
                  waiting: { boxShadow: "0 0 10px #8b5cf6" },
                  lit: { boxShadow: "0 0 45px #8b5cf6" },
                }}
                className="absolute bottom-0 -left-16 sm:-left-[4.75rem] h-14 w-14 rounded-full bg-[radial-gradient(circle_at_35%_30%,#f0abfc,#8b5cf6_45%,#1e1b4b)]"
              />
              <motion.a
                href="#contact"
                variants={{ waiting: { opacity: 0.4, x: 30 }, lit: { opacity: 1, x: 0 } }}
                className="absolute bottom-2 left-0 inline-flex items-center gap-2 rounded-full border border-primary bg-card px-4 py-2.5 text-sm sm:text-base font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
              >
                Next mission: your team?
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};