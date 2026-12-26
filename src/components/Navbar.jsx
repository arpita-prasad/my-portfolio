import { cn } from "@/lib/utils";
import { FileText, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const RESUME = encodeURI("/Arpita_Prasad(Resume).pdf");

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("#hero");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setIsScrolled(window.scrollY > 10);
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) * 100 : 0);

      let current = "#hero";
      for (const { href } of navItems) {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = href;
      }
      setActive(max > 0 && window.scrollY >= max - 2 ? "#contact" : current);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
      handleScroll();
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <nav
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300",
          isScrolled && !isMenuOpen ? "py-2 bg-background/70 backdrop-blur-md" : "py-3 md:py-4"
        )}
      >
        <div aria-hidden="true" className="absolute top-0 left-0 h-0.5 bg-linear-to-r from-transparent to-primary" style={{ width: `${progress}%` }}>
          <span className="absolute right-0 -top-0.5 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_4px_#8b5cf6]" />
        </div>

        <div className="container mx-auto flex items-center justify-between px-4">
          <a href="#hero" onClick={() => setIsMenuOpen(false)} className="text-lg md:text-xl font-bold text-glow">
            Arpita Prasad
          </a>

          <div className="hidden md:flex rounded-full border border-primary/30 bg-card/60 backdrop-blur-md p-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={active === item.href ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-2.5 lg:px-4 py-1.5 text-xs lg:text-sm transition-colors",
                  active === item.href ? "text-white" : "text-foreground/70 hover:text-primary"
                )}
              >
                {active === item.href && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-primary shadow-[0_0_18px_#8b5cf6]"
                  />
                )}
                <span className="relative">{item.name}</span>
              </a>
            ))}
          </div>

          <a
            href={RESUME}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open resume"
            className="hidden md:flex items-center gap-2 rounded-full border border-primary px-2.5 lg:px-4 py-1.5 text-sm text-primary shadow-[0_0_12px_rgba(139,92,246,0.4)] transition hover:bg-primary hover:text-white hover:shadow-[0_0_22px_#8b5cf6]"
          >
            <FileText className="h-4 w-4" />
            <span className="hidden lg:inline">Resume</span>
          </a>

          <button
            onClick={() => setIsMenuOpen((open) => !open)}
            className="md:hidden p-2 text-foreground"
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center gap-3 bg-background",
          "transition-all duration-500",
          isMenuOpen
            ? "visible [clip-path:circle(150%_at_90%_5%)]"
            : "invisible [clip-path:circle(0%_at_90%_5%)]"
        )}
      >
        {navItems.map((item, i) => (
          <motion.a
            key={item.href}
            href={item.href}
            onClick={() => setIsMenuOpen(false)}
            initial={false}
            animate={isMenuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }}
            transition={{ delay: isMenuOpen ? 0.15 + i * 0.07 : 0 }}
            className={cn(
              "w-56 rounded-full py-3 text-center text-xl font-medium",
              active === item.href ? "bg-primary text-white shadow-[0_0_22px_#8b5cf6]" : "text-foreground/80"
            )}
          >
            {item.name}
          </motion.a>
        ))}
        <a
          href={RESUME}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setIsMenuOpen(false)}
          className="mt-2 flex w-56 items-center justify-center gap-2 rounded-full border border-primary py-3 text-xl font-medium text-primary"
        >
          <FileText className="h-5 w-5" /> Resume
        </a>
      </div>
    </MotionConfig>
  );
};