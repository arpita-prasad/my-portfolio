import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <section className="h-screen w-full flex flex-col justify-center items-center bg-background px-4 text-center">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-muted-foreground max-w-md mb-6">
        Oops! The page you're looking for doesn't exist, was removed, or is temporarily unavailable.
      </p>

      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-all duration-300"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>
    </section>
  );
};