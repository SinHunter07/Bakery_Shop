import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Facebook, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Contact = () => {
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Thank you! We'll be in touch shortly. 🥐");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <section id="contact" className="py-24 md:py-32 gradient-warm">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-14"
        >
          <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">Get In Touch</span>
          <h2 className="mt-4 text-4xl md:text-5xl text-cocoa text-balance">
            Place an order or just <em className="text-primary">say hi</em>.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Custom cakes, weekly bread orders, or a little weekend treat — we'd love to bake something special for you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-card rounded-3xl p-8 md:p-10 shadow-card space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-cocoa mb-2">Your name</label>
                <input
                  id="name" name="name" required
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-transparent focus:border-primary focus:bg-background outline-none transition"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-cocoa mb-2">Email</label>
                <input
                  id="email" name="email" type="email" required
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-transparent focus:border-primary focus:bg-background outline-none transition"
                  placeholder="jane@example.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-cocoa mb-2">Message</label>
              <textarea
                id="message" name="message" rows={5} required
                className="w-full px-4 py-3 rounded-xl bg-muted border border-transparent focus:border-primary focus:bg-background outline-none transition resize-none"
                placeholder="Tell us what you'd love to order..."
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium shadow-warm hover:shadow-soft transition disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send Message"}
              <Send className="w-4 h-4" />
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 space-y-4"
          >
            {[
              { icon: Phone, label: "Call us", value: "+1 (555) 014-2025" },
              { icon: Mail, label: "Email", value: "hello@tahanangtamis.com" },
              { icon: MapPin, label: "Visit", value: "Manila, Philippines" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4 p-5 rounded-2xl bg-card/70 backdrop-blur border border-border">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-secondary text-primary shrink-0">
                  <c.icon className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                  <div className="text-cocoa font-medium mt-0.5">{c.value}</div>
                </div>
              </div>
            ))}

            <div className="p-5 rounded-2xl bg-card/70 backdrop-blur border border-border">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Follow along</div>
              <div className="flex gap-3">
                <a href="#" aria-label="Instagram" className="grid place-items-center w-11 h-11 rounded-xl bg-secondary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" aria-label="Facebook" className="grid place-items-center w-11 h-11 rounded-xl bg-secondary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
