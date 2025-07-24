import { ArrowRight, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI-Powered MCQ Generator",
    description:
      "A Flask-based web application that generates Multiple Choice Questions (MCQs) from uploaded documents using LLM (LLaMA-3 via Groq API).",
    image: "/projects/project1.png",
    tags: ["Python", "Flask", "Langchain", "Groq (LLaMA-3 model)"],
    githubUrl: "https://github.com/arpita-prasad/AI-Powered-MCQ-Generator",
  },
  {
    id: 2,
    title: "HydroSense",
    description:
      "A smart app to predict and monitor water pollutant levels for safer water quality.",
    image: "/projects/project2.png",
    tags: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    githubUrl: "https://github.com/arpita-prasad/WaterQualityPrediction",
  },
  {
    id: 3,
    title: "EcoSort",
    description:
      "An interactive web app that identifies waste from images and promotes awareness of its environmental impact.",
    image: "/projects/project3.png",
    tags: ["Tensorflow", "Keras", "NumPy", "Teachable Machine"],
    githubUrl: "https://github.com/arpita-prasad/Waste-Classifier",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Here’s what I’ve been building lately — projects that helped me grow and challenge my skills.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col justify-between"
            >
              <div>
                <div className="h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 mt-auto flex justify-end">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  className="text-foreground/80 hover:text-primary transition-transform duration-300 transform hover:scale-110"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/arpita-prasad"
          >
            <span className="leading-none">Check My GitHub</span>
            <ArrowRight className="w-5 h-5 mt-[1px]" />
          </a>
        </div>
      </div>
    </section>
  );
};