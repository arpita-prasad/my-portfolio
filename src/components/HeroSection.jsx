import { Typewriter } from "react-simple-typewriter";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            <span className="opacity-0 animate-fade-in">Hi, I'm</span>{" "}
            <span className="text-primary opacity-0 animate-fade-in-delay-1 block sm:inline whitespace-nowrap">
              <Typewriter
                words={['Arpita Prasad']}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
            I'm a Data Science enthusiast fueled by curiosity and a passion for real-world impact.
            With strong Python skills and practical ML experience, I craft intelligent solutions that transform raw data into powerful, actionable insights.
          </p>

          <div className="pt-4 opacity-0 animate-fade-in-delay-4 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a href="#projects" className="cosmic-button">
            View My Work
          </a>
          <a
            href="#contact"
            className="cosmic-button bg-transparent border-2 border-primary text-primary hover:bg-secondary"
          >
          Let's Talk
          </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
        <div className="w-5 h-9.5 border-2 border-primary rounded-full flex items-start justify-center relative">
        <span className="w-2 h-2 bg-primary rounded-full absolute left-1/2 -translate-x-1/2 animate-bounce-dot" />
        </div>
      <style>
      {`
        @keyframes bounce-dot {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(1.5rem); }
        }
        .animate-bounce-dot {
        animation: bounce-dot 2.5s infinite;
        }
      `}
      </style>
      </div>
    </section>
  );
};