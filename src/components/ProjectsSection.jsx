import { useEffect, useState } from "react";
import { ArrowRight, Github } from "lucide-react";

const projects = [
  {
    file: "synaptiq.md",
    title: "SYNAPTIQ",
    description:
      "A full-stack AI learning platform featuring a custom RAG pipeline for context-aware PDF chat, AI-generated flashcards, MCQ quizzes, and learning analytics.",
    image: "/projects/project1.png",
    tags: ["React", "Node.js", "MongoDB", "Gemini API", "RAG"],
    githubUrl: "https://github.com/arpita-prasad/ai-learning-assistant",
  },
  {
    file: "quakex.md",
    title: "Quakex",
    description:
      "A seismic risk analysis system that uses LightGBM to predict earthquake magnitude and classify severity, featuring interactive dashboards and geospatial visualizations.",
    image: "/projects/project2.png",
    tags: ["Python", "Streamlit", "LightGBM", "Plotly", "Pandas"],
    githubUrl: "https://github.com/arpita-prasad/earthquake-prediction-using-machine-learning",
  },
  {
    file: "arthabot.md",
    title: "ArthaBot",
    description:
      "An AI-powered NLP application that detects and explains eight types of linguistic ambiguity in Hindi and Hinglish, providing multiple interpretations and contextual insights.",
    image: "/projects/project3.png",
    tags: ["React", "Gemini 2.5 Flash", "NLP", "JavaScript"],
    githubUrl: "https://github.com/arpita-prasad/ambiguity",
  },
];

const RESUME = encodeURI("/Arpita_Prasad(Resume).pdf");

const ProjectView = ({ project }) => (
  <>
    <div className="grid gap-5 md:grid-cols-2">
      <img src={project.image} alt={project.title} className="w-full aspect-video self-start object-contain bg-black/40 rounded-md border border-primary/30" />
      <div>
        <h3 className="text-xl font-bold text-primary mb-2"># {project.title}</h3>
        <p className="font-sans text-sm leading-relaxed text-foreground/80">{project.description}</p>
      </div>
    </div>
    <p className="mt-4 text-xs text-foreground/50">stack:</p>
    <div className="mt-1 flex flex-wrap gap-2">
      {project.tags.map((tag) => (
        <span key={tag} className="rounded border border-primary/40 bg-primary/10 px-2 py-0.5 text-xs text-primary">
          {tag}
        </span>
      ))}
    </div>
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 flex w-full sm:w-fit items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.7)] transition hover:scale-105"
    >
      <Github className="w-4 h-4" /> View Code on GitHub
      <ArrowRight className="w-4 h-4" />
    </a>
  </>
);

export const ProjectsSection = () => {
  const [command, setCommand] = useState(`cat ${projects[0].file}`);
  const [typed, setTyped] = useState(0);
  const [input, setInput] = useState("");
  const done = typed >= command.length;

  const name = command.trim().toLowerCase();
  const project = projects.find((p) => name === `cat ${p.file}`);

  useEffect(() => {
    if (done) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setTyped((n) => (still ? command.length : n + 1)), 55);
    return () => clearTimeout(timer);
  }, [typed, done, command]);

  const run = (next) => {
    setCommand(next);
    setTyped(0);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setCommand(input.trim());
    setTyped(input.trim().length);
    setInput("");
  };

  const link = "rounded-full border border-primary px-4 py-2 text-sm text-primary transition hover:bg-primary hover:text-white";

  const output = () => {
    if (project) return <ProjectView project={project} />;
    if (name === "help")
      return (
        <ul className="space-y-1 text-sm">
          <li><span className="text-primary">ls</span> : list projects</li>
          <li><span className="text-primary">cat &lt;file&gt;</span> : open a project</li>
          <li><span className="text-primary">clear</span> : clear the screen</li>
          <li className="text-foreground/50">psst... try sudo hire arpita</li>
        </ul>
      );
    if (name === "ls")
      return (
        <div className="flex flex-wrap gap-4 text-sm">
          {projects.map((p) => (
            <button key={p.file} onClick={() => run(`cat ${p.file}`)} className="text-blue-300 underline">
              {p.file}
            </button>
          ))}
        </div>
      );
    if (name === "sudo hire arpita")
      return (
        <div>
          <p className="text-green-400 font-bold text-lg">Access granted ✔</p>
          <p className="text-sm my-3">Excellent decision. Initiating onboarding...</p>
          <div className="flex flex-wrap gap-3">
            <a href={RESUME} target="_blank" rel="noopener noreferrer" className={link}>Open Resume</a>
            <a href="mailto:arpitaprasad09@gmail.com" className={link}>Email Me</a>
            <a href="https://www.linkedin.com/in/arpita-prasad" target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
          </div>
        </div>
      );
    if (name === "clear") return null;
    return <p className="text-sm text-red-400 break-words">command not found: {command}. Type help.</p>;
  };

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-24 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-sm text-foreground/60 mb-8">Tap a command, or type help</p>

        <div className="overflow-hidden rounded-xl border border-primary/40 bg-background/90 text-left font-mono shadow-[0_0_45px_rgba(139,92,246,0.3)]">
          <div className="flex items-center gap-1.5 border-b border-primary/20 bg-card px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-3 text-xs text-foreground/50">arpita@portfolio: ~/projects</span>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-primary/20 p-3">
            {projects.map((p) => (
              <button
                key={p.file}
                onClick={() => run(`cat ${p.file}`)}
                aria-pressed={p === project}
                className={`rounded-md border px-3 py-1.5 text-xs sm:text-sm transition ${
                  p === project ? "border-primary bg-primary text-white" : "border-primary/30 hover:border-primary"
                }`}
              >
                cat {p.file}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-6">
            <p className="text-sm mb-4">
              <span className="text-green-400">$ </span>
              {command.slice(0, typed)}
              <span className="animate-pulse text-primary">▌</span>
            </p>

            <div key={command} aria-live="polite" className={done ? "print" : "invisible"}>
              {output()}
            </div>

            <form onSubmit={submit} className="mt-5 flex items-center gap-2 border-t border-primary/20 pt-3">
              <span className="text-green-400">$</span>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Type a command"
                placeholder="type a command..."
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                className="flex-1 min-w-0 bg-transparent text-base sm:text-sm focus:outline-none"
              />
              <button type="submit" className="text-xs text-primary">Enter ↵</button>
            </form>
          </div>
        </div>

        <div className="text-center mt-10">
          <a className="cosmic-button inline-flex items-center gap-2" target="_blank" rel="noopener noreferrer" href="https://github.com/arpita-prasad">
            Explore My GitHub
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <style>{`
        .print { animation: print 0.8s steps(14) both; }
        @keyframes print { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
        @media (prefers-reduced-motion: reduce) { .print { animation: none; } }
      `}</style>
    </section>
  );
};