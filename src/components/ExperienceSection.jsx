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
    title: "Machine Learning Intern",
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
    <section id="experience" className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Experience</span>
        </h2>

        <div className="relative ml-5 border-l-2 border-primary/30">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative mb-10 pl-8"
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
                className="absolute left-[-1.15rem] top-2 w-8 h-8 flex items-center justify-center rounded-full bg-primary text-white shadow-md"
              >
                <Briefcase className="w-4 h-4" />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, y: -2, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="bg-card p-5 rounded-lg shadow-md"
              >
                <h3 className="text-xl font-semibold">{exp.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {exp.institution}
                </p>
                <p className="text-muted-foreground mt-2">{exp.description}</p>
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