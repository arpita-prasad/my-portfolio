import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY 
      )
      .then(
        () => {
          toast({
            title: "Message sent!",
            description: "Thank you for your message. I'll get back to you soon.",
          });
          formRef.current.reset();
        },
        (error) => {
          toast({
            title: "Failed to send",
            description: "Something went wrong. Please try again later.",
            variant: "destructive",
          });
          console.error(error);
        }
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 px-4 bg-secondary/40">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-3 sm:mb-4">
          Get In <span className="text-primary">Touch</span>
        </h2>
        <p className="text-center text-muted-foreground text-sm sm:text-base mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto px-4">
          Got an idea or a project you're excited about? Let's bring it to life together. I'm always open to new collaborations and conversations.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row rounded-xl sm:rounded-2xl shadow-lg overflow-hidden bg-card"
        >
          <div className="md:w-5/12 w-full bg-gradient-to-br from-primary/90 to-primary/60 text-white flex flex-col justify-between p-6 sm:p-7 md:p-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 tracking-tight">Let's Connect!</h3>
              <div className="space-y-4 sm:space-y-5 md:space-y-6">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: "arpitaprasad09@gmail.com",
                    href: "mailto:arpitaprasad09@gmail.com",
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: "+91 7908307377",
                    href: "tel:+11234567890",
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: "West Bengal, India",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 sm:gap-4 bg-white/10 p-3 sm:p-4 rounded-md"
                  >
                    <div className="p-2 sm:p-3 rounded-full bg-white/20 text-white shadow flex-shrink-0">
                      <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-medium text-xs sm:text-sm">{item.label}</h4>
                      <a
                        href={item.href}
                        className="block text-white/80 hover:text-white transition-colors text-xs sm:text-sm break-words"
                      >
                        {item.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 sm:pt-10">
              <h4 className="font-semibold mb-3 sm:mb-4 text-xs sm:text-sm text-center">Find Me On</h4>
              <div className="flex justify-center space-x-4 sm:space-x-6">
                <a href="https://www.linkedin.com/in/arpita-prasad" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition transform">
                  <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a href="https://www.github.com/arpita-prasad" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition transform">
                  <Github className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a href="https://www.instagram.com/ethereal_enigma.9" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition transform">
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:w-7/12 w-full bg-card p-6 sm:p-7 md:p-8 flex items-center">
            <form ref={formRef} onSubmit={handleSubmit} className="w-full space-y-4 sm:space-y-5 md:space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-primary">Drop a Message!</h3>

              <div>
                <label htmlFor="name" className="text-xs sm:text-sm font-medium block mb-2 text-left">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="user_name"
                  required
                  placeholder="What's your name?"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-input rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none text-left"
                />
              </div>

              <div>
                <label htmlFor="email" className="text-xs sm:text-sm font-medium block mb-2 text-left">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="user_email"
                  required
                  placeholder="Where can I reach you back?"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-input rounded-md bg-background focus:ring-2 focus:ring-primary focus:outline-none text-left"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-xs sm:text-sm font-medium block mb-2 text-left">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="What would you like to talk about?"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-input rounded-md bg-background resize-none h-28 sm:h-32 focus:ring-2 focus:ring-primary focus:outline-none text-left"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "w-full flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-white bg-primary rounded-md transition hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
                )}
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-[2px] sm:mt-[3px]" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};