export const Footer = () => {
  return (
    <footer className="bg-secondary/20 backdrop-blur-sm shadow-sm border border-border/40 rounded-xl mx-4 mt-16 px-6 py-8">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground text-center md:text-left">
          &copy; {new Date().getFullYear()} <span className="font-medium">Arpita Prasad</span>. All rights reserved.
        </p>

        <a
          href="#hero"
          className="px-4 py-2 text-sm rounded-md border border-primary text-primary hover:bg-primary hover:text-background transition"
        >
          Back to Top
        </a>
      </div>
    </footer>
  );
};