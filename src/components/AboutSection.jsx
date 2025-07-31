import { BarChart3, BrainCircuit, Laptop2 } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 md:mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
          <div className="space-y-4 sm:space-y-5 md:space-y-6">
            <h3 className="text-xl sm:text-2xl font-semibold leading-tight">
              Data Science Enthusiast with a Passion for Building Better Interfaces
            </h3>

            <p className="text-muted-foreground text-sm sm:text-base">
              I’m a BTech student in Artificial Intelligence & Data Science, passionate about using technology to solve real-world problems. I enjoy working with Python, machine learning, and turning raw data into meaningful insights.
            </p>

            <p className="text-muted-foreground text-sm sm:text-base">
              Alongside my passion for data, I'm deeply interested in front-end development and learning how to build simple, thoughtful user experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href="/Arpita Prasad (resume).pdf"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:gap-6">
            <div className="gradient-border p-4 sm:p-5 md:p-6 card-hover">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="p-2 sm:p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="text-left min-w-0">
                  <h4 className="font-semibold text-base sm:text-lg">Data Science</h4>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    Developing machine learning solutions and uncovering insights from real-world data to drive smarter decisions.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-4 sm:p-5 md:p-6 card-hover">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="p-2 sm:p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <BrainCircuit className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="text-left min-w-0">
                  <h4 className="font-semibold text-base sm:text-lg">AI & Machine Learning</h4>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    Exploring real-world applications of artificial intelligence to solve meaningful problems and improve everyday systems.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-4 sm:p-5 md:p-6 card-hover">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="p-2 sm:p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <Laptop2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <div className="text-left min-w-0">
                  <h4 className="font-semibold text-base sm:text-lg">Front-End Development</h4>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    Learning to build responsive and user-friendly interfaces with a focus on simplicity, usability, and visual appeal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};