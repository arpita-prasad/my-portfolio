import { BarChart3, BrainCircuit, Laptop2 } from "lucide-react";
import { MotionConfig, motion } from "framer-motion";

const CARDS = [
  {
    icon: BarChart3,
    title: "Data Science & Analytics",
    chips: ["Python", "Data Analysis", "Predictive Modelling"],
    text: "Working with data to uncover patterns, extract meaningful insights, and develop data-driven approaches to real-world problems.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    chips: ["Machine Learning", "Predictive Systems"],
    text: "Developing and experimenting with machine learning models, predictive systems, and intelligent solutions for practical applications.",
  },
  {
    icon: Laptop2,
    title: "Full-Stack & AI Development",
    chips: ["APIs", "RAG Pipelines", "Web Apps"],
    text: "Building functional web applications and integrating AI capabilities, APIs, and RAG pipelines into practical software solutions.",
  },
];

const trackMouse = (e) => {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const x = e.clientX - box.left;
  const y = e.clientY - box.top;
  el.style.setProperty("--x", `${x}px`);
  el.style.setProperty("--y", `${y}px`);
  el.style.transform = `perspective(700px) rotateX(${(0.5 - y / box.height) * 10}deg) rotateY(${(x / box.width - 0.5) * 10}deg)`;
};
const resetTilt = (e) => {
  e.currentTarget.style.transform = "";
};

export const AboutSection = () => {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="py-16 sm:py-20 md:py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 md:mb-12 text-center">
            About <span className="text-primary">Me</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="space-y-5 text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold leading-snug text-balance">
                Building Intelligent Solutions Through Data & AI
              </h3>

              <p className="text-muted-foreground text-sm sm:text-base">
                I’m a final year B.Tech student in <strong className="font-semibold text-foreground">Computer Science and Engineering specializing in Data Science.</strong> With experience in machine learning and AI-powered application development, I enjoy exploring how technology can solve complex, real-world problems.
              </p>

              <p className="text-muted-foreground text-sm sm:text-base">
                My interests lie in predictive modelling, data-driven problem solving, and building intelligent applications. I also enjoy full-stack development, bringing ideas to life through functional, user-focused solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
                <a href="#contact" className="cosmic-button">
                  Let's Connect
                </a>
                <a
                  href={encodeURI("/Arpita_Prasad(Resume).pdf")}
                  download
                  className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
                >
                  View Resume
                </a>
              </div>
            </div>

            <div className="relative space-y-5 pl-8">
              <div aria-hidden="true" className="absolute left-2 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-primary/60 to-transparent">
                <span className="signal absolute -left-1 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_14px_5px_#8b5cf6]" />
              </div>

              {CARDS.map(({ icon: Icon, title, text, chips }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: i * 0.15 }}
                  className="relative"
                >
                  <span aria-hidden="true" className="absolute -left-6 top-1/2 h-px w-6 bg-primary/40">
                    <span className="spark absolute -top-0.5 h-1.5 w-1.5 rounded-full bg-white opacity-0 shadow-[0_0_10px_3px_#8b5cf6]" style={{ animationDelay: `${i * 2 + 1}s` }} />
                  </span>
                  <span aria-hidden="true" className="absolute -left-7.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-primary bg-background" />

                  <div
                    onPointerMove={trackMouse}
                    onPointerLeave={resetTilt}
                    className="fire group relative overflow-hidden rounded-xl border border-border bg-card/80 backdrop-blur p-4 sm:p-5 transition-transform duration-200"
                    style={{ animationDelay: `${i * 2 + 1.4}s` }}
                  >
                    <span aria-hidden="true" className="pointer-events-none absolute left-[var(--x)] top-[var(--y)] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative flex items-start gap-3 sm:gap-4">
                      <div className="p-2 sm:p-3 rounded-full bg-primary/10 flex-shrink-0">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                      </div>
                      <div className="text-left min-w-0">
                        <h4 className="font-semibold text-base sm:text-lg">{title}</h4>
                        <p className="text-muted-foreground text-sm sm:text-base">{text}</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {chips.map((chip, j) => (
                            <li
                              key={chip}
                              className="chip rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-xs text-primary"
                              style={{ animationDelay: `${i * 2 + 1.4 + j * 0.15}s` }}
                            >
                              {chip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          .signal { top: 0; animation: travel 6s linear infinite; }
          @keyframes travel { from { top: 0; } to { top: 100%; } }
          .spark { animation: spark 6s linear infinite; }
          @keyframes spark {
            0% { left: 0; opacity: 1; }
            7% { left: 100%; opacity: 1; }
            8%, 100% { left: 100%; opacity: 0; }
          }
          .chip { animation: chip-pop 6s ease-out infinite; }
          @keyframes chip-pop {
            0%, 12%, 100% { transform: none; }
            5% { transform: translateY(-4px) scale(1.1); }
          }
          .fire { animation: fire 6s ease-out infinite; }
          @keyframes fire {
            0%, 100% { border-color: #a78bfa; box-shadow: 0 0 28px rgba(139, 92, 246, 0.55); }
            28%, 90% { border-color: hsl(var(--border)); box-shadow: 0 0 0 rgba(139, 92, 246, 0); }
          }
          @media (prefers-reduced-motion: reduce) {
            .fire, .chip, .spark { animation: none; }
            .signal { display: none; }
          }
        `}</style>
      </section>
    </MotionConfig>
  );
};