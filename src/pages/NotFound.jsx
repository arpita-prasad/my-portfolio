import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { StarBackground } from "@/components/StarBackground";

export const NotFound = () => {
  return (
    <section className="relative min-h-svh w-full flex flex-col justify-center items-center overflow-hidden px-4 text-center">
      <StarBackground />

      <div className="relative z-10 flex flex-col items-center">
        <h1 aria-label="404" className="flex items-center gap-2 sm:gap-4 text-8xl sm:text-9xl font-black text-primary text-glow">
          <span aria-hidden="true">4</span>
          <span aria-hidden="true" className="relative h-24 w-24 sm:h-32 sm:w-32">
            <span className="absolute inset-2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#f0abfc,#8b5cf6_45%,#1e1b4b)] shadow-[0_0_50px_#8b5cf6]" />
            <span className="absolute left-[-15%] top-[40%] h-1/5 w-[130%] -rotate-12 rounded-[50%] border-2 border-blue-300/70" />
            <span className="absolute -inset-4 motion-safe:animate-[spin_9s_linear_infinite]">
              <span className="absolute left-1/2 -top-3 -translate-x-1/2 text-3xl">🧑‍🚀</span>
            </span>
          </span>

          <span aria-hidden="true">4</span>
        </h1>

        <h2 className="mt-8 text-2xl md:text-3xl font-semibold mb-2">Lost in space</h2>
        <p className="text-foreground/70 max-w-md mb-8">
          Oops! The page you're looking for has drifted out of orbit. It doesn't exist, was removed, or is temporarily unavailable.
        </p>

        <Link to="/" className="cosmic-button group inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>
      </div>
    </section>
  );
};