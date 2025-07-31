import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      setAnimationKey(prev => prev + 1);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <nav
      className={cn(
        "fixed w-full z-40 transition-all duration-300",
        isScrolled ? "py-2 md:py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-3 md:py-5"
      )}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <a
          className="text-lg md:text-xl font-bold text-primary flex items-center"
          href="#hero"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="relative z-10">
            <span className="text-glow text-foreground">Arpita Prasad</span>
          </span>
        </a>

        <div className="hidden md:flex space-x-6 lg:space-x-8">
          {navItems.map((item, key) => (
            <a
              key={key}
              href={item.href}
              className="text-sm lg:text-base text-foreground/80 hover:text-primary transition-colors duration-300 relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden p-2 text-foreground z-50 relative"
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
        >
          <div className="w-6 h-6 relative">
            <Menu 
              className={cn(
                "w-6 h-6 absolute transition-all duration-300",
                isMenuOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
              )} 
            />
            <X 
              className={cn(
                "w-6 h-6 absolute transition-all duration-300",
                isMenuOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
              )} 
            />
          </div>
        </button>

        <div
          className={cn(
            "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
            "transition-all duration-300 md:hidden min-h-screen w-full",
            isMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          )}
        >
          <div className="flex flex-col space-y-6 text-center px-4 py-8 max-w-sm w-full" key={animationKey}>
            {navItems.map((item, key) => (
              <a
                key={`${animationKey}-${key}`}
                href={item.href}
                className={cn(
                  "text-xl font-medium text-foreground/80 hover:text-primary transition-all duration-300",
                  "transform hover:scale-105 py-3 px-6 rounded-lg hover:bg-primary/10 block w-full",
                  isMenuOpen ? "animate-fadeInUp" : ""
                )}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  animationDelay: isMenuOpen ? `${key * 0.1}s` : "0s",
                  animationFillMode: "both"
                }}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <style>
        {`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out both;
        }
      `}</style>
    </nav>
  );
};