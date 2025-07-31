import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Web Development Intern",
    institution: "Student Research Forum (SRF), SMIT",
    description:
      "Contributed to frontend development while gaining hands-on experience with modern tools like React and Tailwind CSS.",
    duration: "May 2025 – Jul 2025",
  },
  {
    title: "AI & Data Analytics Intern",
    institution: "Edunet Foundation",
    description:
      "Built and deployed a water quality prediction model using a multi-output Random Forest Regressor for real-time pollutant forecasting.",
    duration: "Jun 2025 – Jul 2025",
  },
  {
    title: "Data Science Intern",
    institution: "ShadowFox",
    description:
      "Focused on data visualization and developing machine learning models to derive insights and support decision-making.",
    duration: "Jul 2025",
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16 sm:py-20 md:py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 md:mb-12 text-center">
          My <span className="text-primary">Experience</span>
        </h2>

        <div className="relative ml-3 sm:ml-4 md:ml-5 border-l-2 border-primary/30">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative mb-8 sm:mb-9 md:mb-10 pl-6 sm:pl-7 md:pl-8"
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  delay: index * 0.1,
                }}
                className="absolute left-[-0.9rem] sm:left-[-1rem] md:left-[-1.15rem] top-2 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-primary text-white shadow-md"
              >
                <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, y: -2, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="bg-card p-4 sm:p-5 rounded-lg shadow-md"
              >
                <h3 className="text-lg sm:text-xl font-semibold leading-tight">{exp.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {exp.institution}
                </p>
                <p className="text-muted-foreground text-sm sm:text-base mt-2 leading-relaxed">{exp.description}</p>
                <p className="text-xs text-muted-foreground mt-1 italic">
                  {exp.duration}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};