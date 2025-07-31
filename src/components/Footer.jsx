export const Footer = () => {
  return (
    <footer className="bg-secondary/20 backdrop-blur-sm shadow-sm border border-border/40 rounded-lg sm:rounded-xl mx-2 sm:mx-4 mt-12 sm:mt-14 md:mt-16 px-4 sm:px-5 md:px-6 py-6 sm:py-7 md:py-8">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
        <p className="text-xs sm:text-sm text-muted-foreground text-center md:text-left">
          &copy; {new Date().getFullYear()} <span className="font-medium">Arpita Prasad</span>. All rights reserved.
        </p>

        <a
          href="#hero"
          className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-md border border-primary text-primary hover:bg-primary hover:text-background transition"
        >
          Back to Top
        </a>
      </div>
    </footer>
  );
};