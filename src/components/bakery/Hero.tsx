import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-bakery.jpg";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt="Freshly baked artisan bread, croissants and a pink frosted cake on a rustic table"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Floating decorations */}
      <div className="absolute top-32 right-10 w-32 h-32 rounded-full bg-blush blur-3xl opacity-60 animate-float" />
      <div className="absolute bottom-20 left-10 w-40 h-40 rounded-full bg-butter blur-3xl opacity-50 animate-float" style={{ animationDelay: "2s" }} />

      <div className="container relative grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 backdrop-blur text-secondary-foreground text-xs font-medium mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Baked fresh every morning
          </motion.div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] text-cocoa text-balance">
            A little taste of{" "}
            <span className="italic text-primary">home</span>,
            <br />
            baked with love.
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-md"
          >
            Handmade cakes, warm bread and golden pastries — crafted in small batches
            from real ingredients and a whole lot of heart.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-primary text-primary-foreground font-medium shadow-warm hover:shadow-soft hover:-translate-y-0.5 transition-all"
            >
              Order Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-card text-cocoa font-medium border border-border hover:border-primary hover:text-primary transition-colors"
            >
              Explore Menu
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 flex items-center gap-8 text-sm text-muted-foreground"
          >
            <div>
              <div className="font-display text-2xl text-primary font-semibold">3+</div>
              <div>Years baking</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <div className="font-display text-2xl text-primary font-semibold">100%</div>
              <div>Homemade</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <div className="font-display text-2xl text-primary font-semibold">★ 4.9</div>
              <div>Customer love</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
