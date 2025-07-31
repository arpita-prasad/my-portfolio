import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import {
  Code2,
  Braces,
  Database,
  Library,
  Wrench,
  Github,
  Figma,
  Notebook
} from "lucide-react";

const skills = [
  // Programming Languages
  { name: "Python", level: 90, category: "languages", icon: <Braces /> },
  { name: "Java", level: 75, category: "languages", icon: <Braces /> },
  { name: "C", level: 75, category: "languages", icon: <Braces /> },
  { name: "SQL (MySQL)", level: 70, category: "languages", icon: <Braces /> },

  // Frontend
  { name: "HTML", level: 80, category: "frontend", icon: <Code2 /> },
  { name: "CSS", level: 75, category: "frontend", icon: <Code2 /> },
  { name: "JavaScript", level: 65, category: "frontend", icon: <Code2 /> },
  { name: "React", level: 70, category: "frontend", icon: <Code2 /> },
  { name: "Tailwind CSS", level: 70, category: "frontend", icon: <Code2 /> },

  // Libraries & Frameworks
  { name: "Pandas", level: 80, category: "libraries", icon: <Library /> },
  { name: "NumPy", level: 80, category: "libraries", icon: <Library /> },
  { name: "Seaborn", level: 75, category: "libraries", icon: <Library /> },
  { name: "Matplotlib", level: 85, category: "libraries", icon: <Library /> },
  { name: "Scikit-learn", level: 88, category: "libraries", icon: <Library /> },
  { name: "TensorFlow", level: 75, category: "libraries", icon: <Library /> },
  { name: "Keras", level: 75, category: "libraries", icon: <Library /> },

  // Databases
  { name: "SQL Server", level: 75, category: "databases", icon: <Database /> },
  { name: "Microsoft Access", level: 70, category: "databases", icon: <Database /> },
  { name: "Oracle", level: 70, category: "databases", icon: <Database /> },

  // Tools
  { name: "Git/Github", level: 85, category: "tools", icon: <Github /> },
  { name: "Figma", level: 80, category: "tools", icon: <Figma /> },
  { name: "Jupyter Notebook", level: 90, category: "tools", icon: <Notebook /> },
  { name: "VS Code", level: 95, category: "tools", icon: <Wrench /> },
  { name: "Google Colab", level: 90, category: "tools", icon: <Wrench /> },
  { name: "Vite", level: 90, category: "tools", icon: <Wrench /> },
];

const categories = ["all", "languages", "frontend", "libraries", "databases", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 md:py-24 px-4 relative bg-secondary/30"
      ref={sectionRef}
    >
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 md:mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-10 md:mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 text-sm sm:text-base rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-3 sm:p-4 rounded-lg shadow-xs card-hover"
            >
              <div className="flex items-center gap-2 text-left mb-3 sm:mb-4">
                <div className="text-primary text-sm sm:text-base">{skill.icon}</div>
                <h3 className="font-semibold text-sm sm:text-base">{skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-1.5 sm:h-2 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "bg-primary h-1.5 sm:h-2 rounded-full origin-left transition-all duration-1000",
                    isVisible ? "w-full" : "w-0"
                  )}
                  style={{ width: isVisible ? skill.level + "%" : 0 }}
                />
              </div>
              <div className="text-right mt-1">
                <span className="text-xs sm:text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};