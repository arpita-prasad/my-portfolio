import { useCallback, useEffect, useRef, useState } from "react";
import { Typewriter } from "react-simple-typewriter";

const NAME = "Arpita Prasad";
const GLYPHS = "01<>/{}[]#*+=?";

const scramble = (solved) =>
  [...NAME]
    .map((char, i) =>
      i < solved || char === " " ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
    )
    .join("");

const DecodedName = () => {
  const [text, setText] = useState(() => scramble(0));
  const timer = useRef();

  const decode = useCallback(() => {
    clearInterval(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(NAME);
      return;
    }
    let tick = 0;
    timer.current = setInterval(() => {
      const solved = Math.floor(++tick / 3) - 2;
      setText(scramble(solved));
      if (solved >= NAME.length) clearInterval(timer.current);
    }, 45);
  }, []);

  useEffect(() => {
    decode();
    return () => clearInterval(timer.current);
  }, [decode]);

  return (
    <span className="relative inline-block whitespace-nowrap" onPointerEnter={decode}>
      <span className="sr-only">{NAME}</span>
      <span aria-hidden="true" className="invisible">{NAME}</span>
      <span aria-hidden="true" className="name-flow absolute inset-0 flex justify-center">
        {text}
      </span>
    </span>
  );
};

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-svh py-24 flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            <span className="inline-block opacity-0 animate-fade-in">Hi, I'm</span>{" "}
            <span className="opacity-0 animate-fade-in-delay-1 inline-block">
              <DecodedName />
            </span>
          </h1>
          <p className="text-xl sm:text-2xl font-semibold min-h-8 opacity-0 animate-fade-in-delay-2">
            <Typewriter
              words={[
                "Aspiring AI/ML Engineer",
                "Data Science Enthusiast",
                "Machine Learning Developer",
                "AI Application Developer",
                "Full-Stack Developer"
              ]}
              loop={0}
              cursor
              typeSpeed={80}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </p>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-delay-3">
            I'm a final year Computer Science student specializing in Data Science, with experience in machine learning and building AI powered applications.
            I enjoy exploring ideas, working with data, and developing practical solutions to real world problems.
          </p>

          <div className="pt-4 opacity-0 animate-fade-in-delay-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>
            <a
              href="#contact"
              className="cosmic-button bg-transparent border-2 border-primary text-primary hover:bg-primary/10"
            >
              Let's Talk
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-5 h-9.5 border-2 border-primary rounded-full relative">
          <span className="w-2 h-2 bg-primary rounded-full absolute left-1/2 -translate-x-1/2 animate-bounce-dot" />
        </div>
      </div>

      <style>{`
        .name-flow {
          background: linear-gradient(90deg, #a78bfa, #60a5fa, #f0abfc, #a78bfa);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 0 14px rgba(139, 92, 246, 0.55));
          animation: name-flow 5s linear infinite;
        }
        @keyframes name-flow { to { background-position: 200% center; } }
        .animate-bounce-dot { animation: bounce-dot 2.5s infinite; }
        @keyframes bounce-dot {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(1.5rem); }
        }
        @media (prefers-reduced-motion: reduce) {
          .name-flow, .animate-bounce-dot { animation: none; }
        }
      `}</style>
    </section>
  );
};