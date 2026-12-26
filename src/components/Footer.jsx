import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden mt-16 pt-10 px-4">
      <a href="#hero" aria-label="Back to top" className="group relative z-10 mx-auto flex h-16 w-16 items-center justify-center">
        <span aria-hidden="true" className="absolute inset-0 rounded-full border border-dashed border-primary/60 motion-safe:animate-[spin_7s_linear_infinite] group-hover:[animation-duration:1.5s]">
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_3px_#8b5cf6]" />
        </span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white transition group-hover:-translate-y-1">
          <ArrowUp className="h-5 w-5" />
        </span>
      </a>

      <div aria-hidden="true" className="satellite pointer-events-none absolute top-6 flex items-center">
        <span className="h-2.5 w-5 border border-blue-300 bg-blue-500/60" />
        <span className="h-px w-1.5 bg-white/70" />
        <span className="h-3 w-3 rounded-sm bg-slate-200" />
        <span className="h-px w-1.5 bg-white/70" />
        <span className="h-2.5 w-5 border border-blue-300 bg-blue-500/60" />
        <span className="satellite-blink absolute left-1/2 -top-1.5 h-1 w-1 rounded-full bg-red-400" />
      </div>

      <div className="relative mt-6 h-24 sm:h-28">
        <div aria-hidden="true" className="absolute left-1/2 top-0 aspect-square w-[220%] -translate-x-1/2 rounded-full border-t-2 border-primary bg-background shadow-[0_-10px_60px_rgba(139,92,246,0.55)]" />
        <p className="relative pt-12 sm:pt-14 text-xs sm:text-sm text-foreground/70 text-center">
          &copy; {new Date().getFullYear()} Arpita Prasad. All rights reserved.
        </p>
      </div>

      <style>{`
        .satellite { left: -70px; animation: orbit-pass 16s linear infinite; }
        @keyframes orbit-pass {
          0% { left: -70px; transform: translateY(14px) rotate(-8deg); }
          35% { transform: translateY(0) rotate(0deg); }
          70%, 100% { left: 105%; transform: translateY(14px) rotate(8deg); }
        }
        .satellite-blink { animation: blink 1s steps(1) infinite; }
        @keyframes blink { 50% { opacity: 0.2; } }
        @media (prefers-reduced-motion: reduce) {
          .satellite { display: none; }
        }
      `}</style>
    </footer>
  );
};