import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { cva } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const ToastProvider = ToastPrimitives.Provider;

const toastStyles = `
  .toast-signal[data-state="open"] { animation: toast-in 0.6s cubic-bezier(.2,1.4,.4,1); }
  .toast-signal[data-state="closed"] { animation: toast-out 0.3s ease-in forwards; }
  .toast-signal[data-swipe="move"] { translate: var(--radix-toast-swipe-move-x) 0; }
  .toast-signal[data-swipe="end"] { animation: toast-out 0.2s ease-out forwards; }
  .toast-signal::after {
    content: ""; position: absolute; left: 0; bottom: 0; height: 3px; width: 100%;
    background: linear-gradient(to right, #60a5fa, #8b5cf6, #f0abfc);
    transform-origin: left; animation: toast-timer 5s linear forwards;
  }
  .toast-signal:hover::after { animation-play-state: paused; }
  @keyframes toast-in { from { opacity: 0; transform: translateX(110%) scale(0.8); } }
  @keyframes toast-out { to { opacity: 0; transform: translateX(110%); } }
  @keyframes toast-timer { to { transform: scaleX(0); } }
  @media (prefers-reduced-motion: reduce) {
    .toast-signal[data-state] { animation-duration: 1ms; }
    .toast-signal::after { display: none; }
  }
`;

const ToastViewport = React.forwardRef(({ className, ...props }, ref) => (
  <>
    <style>{toastStyles}</style>
    <ToastPrimitives.Viewport
      ref={ref}
      className={cn(
        "fixed top-0 z-100 flex max-h-screen w-full flex-col-reverse gap-3 p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        className
      )}
      {...props}
    />
  </>
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;

const toastVariants = cva(
  "toast-signal group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-xl border p-5 pr-9 text-left backdrop-blur-md",
  {
    variants: {
      variant: {
        default:
          "border-primary/60 bg-card/95 text-foreground shadow-[0_0_30px_rgba(139,92,246,0.45)]",
        destructive:
          "destructive border-red-500/70 bg-red-950/95 text-red-50 shadow-[0_0_30px_rgba(239,68,68,0.45)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const Toast = React.forwardRef(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  );
});
Toast.displayName = ToastPrimitives.Root.displayName;

const ToastAction = React.forwardRef(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-full border border-primary bg-transparent px-3 text-sm font-medium transition-colors hover:bg-primary/20 focus:outline-hidden focus:ring-2 focus:ring-primary disabled:pointer-events-none disabled:opacity-50",
      className
    )}
    {...props}
  />
));
ToastAction.displayName = ToastPrimitives.Action.displayName;

const ToastClose = React.forwardRef(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    aria-label="Close"
    className={cn(
      "absolute right-2 top-2 rounded-full p-1 opacity-60 transition hover:opacity-100 hover:rotate-90 focus:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-primary",
      className
    )}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
  </ToastPrimitives.Close>
));
ToastClose.displayName = ToastPrimitives.Close.displayName;

const ToastTitle = React.forwardRef(({ className, ...props }, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className={cn(
      "flex items-center gap-2 text-sm font-bold before:h-2 before:w-2 before:rounded-full before:bg-current before:shadow-[0_0_8px_2px_currentColor] before:content-[''] motion-safe:before:animate-pulse",
      className
    )}
    {...props}
  />
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;

const ToastDescription = React.forwardRef(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className={cn("text-sm opacity-90", className)}
    {...props}
  />
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

export {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
};