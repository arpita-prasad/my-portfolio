import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";

const CLUSTERS = [
  { name: "Programming Languages", color: "#a78bfa", skills: ["C", "Python", "Java"] },
  { name: "Data Science and ML", color: "#60a5fa", skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn", "TensorFlow", "Keras", "PyTorch", "Weka"] },
  { name: "Web Development", color: "#f472b6", skills: ["HTML", "CSS", "Javascript", "React", "Node.js"] },
  { name: "Databases and Cloud", color: "#34d399", skills: ["MySQL", "MongoDB", "Apprite", "Vercel", "Render"] },
  { name: "Tools & Platforms", color: "#fbbf24", skills: ["Git/Github", "Jupyter Notebook", "VS Code", "Google Colab", "Postman", "Figma"] },
];

const SPREAD = [1, 0.55, 0.2, 0];

const noise = (n) => ((Math.sin(n * 91.7) * 43758.5) % 1);

export const SkillsSection = () => {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const done = step === SPREAD.length - 1;

  useEffect(() => {
    if (!running || done) return;
    const timer = setTimeout(() => setStep((s) => s + 1), 1100);
    return () => clearTimeout(timer);
  }, [running, step, done]);

  return (
    <MotionConfig reducedMotion="user">
      <section id="skills" className="py-16 sm:py-20 md:py-24 px-4 relative overflow-hidden">
        <motion.div
          className="container mx-auto max-w-5xl"
          onViewportEnter={() => setRunning(true)}
          viewport={{ amount: 0.2, once: true }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-center">
            My <span className="text-primary">Skills</span>
          </h2>
          <div className="flex justify-center mb-10">
            <button
              onClick={() => setStep(0)}
              disabled={!done}
              aria-label="Replay clustering"
              className="group flex items-center gap-3 rounded-full border border-primary/40 bg-card/80 px-4 py-2 font-mono text-xs sm:text-sm transition hover:border-primary hover:shadow-[0_0_18px_rgba(139,92,246,0.5)]"
            >
            <span className={`h-2 w-2 rounded-full ${done ? "bg-green-400" : "bg-amber-400 animate-pulse"}`} />
              <span className="text-foreground/70">
                {done ? "KMeans converged" : `clustering... ${step + 1}/3`}
              </span>
            <span className={`text-base text-primary ${done ? "transition-transform duration-500 group-hover:rotate-180" : "animate-spin"}`}>
              ⟳
            </span>
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-5">
            {CLUSTERS.map((cluster, c) => (
              <div
                key={cluster.name}
                className="relative w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)] rounded-[2.5rem] border border-dashed p-6 transition-colors duration-700"
                style={{
                  borderColor: done ? cluster.color : "transparent",
                  background: done ? `${cluster.color}12` : "transparent",
                }}
              >
                <h3 className="mb-4 text-center font-mono text-sm transition-opacity duration-700" style={{ color: cluster.color, opacity: done ? 1 : 0 }}>
                  ✕ {cluster.name}
                </h3>
                <ul className="flex flex-wrap justify-center gap-2">
                  {cluster.skills.map((skill, i) => {
                    const n = c * 10 + i + 1;
                    return (
                      <motion.li
                        key={skill}
                        animate={{ x: noise(n) * 90 * SPREAD[step], y: noise(n + 50) * 180 * SPREAD[step] }}
                        transition={{ type: "spring", stiffness: 70, damping: 12 }}
                        whileHover={{ scale: 1.15 }}
                        className="flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs sm:text-sm transition-colors duration-700"
                        style={{ borderColor: step ? cluster.color : "#64748b" }}
                      >
                        <span className="h-2 w-2 rounded-full transition-colors duration-700" style={{ background: step ? cluster.color : "#64748b" }} />
                        {skill}
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
};