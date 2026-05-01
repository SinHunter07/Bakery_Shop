import { motion } from "framer-motion";
import ownerImg from "@/assets/owner.jpg";

export const Owner = () => {
  return (
    <section id="owner" className="py-24 md:py-32 overflow-hidden">
      <div className="container grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-blush/40 blur-2xl -z-10" />
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-warm">
            <img
              src={ownerImg}
              alt="Andrea Serena Mariano (Dambie), founder and head baker, holding a tray of fresh pastries"
              loading="lazy"
              width={1024}
              height={1280}
              className="w-full h-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="absolute -bottom-6 -right-2 md:-right-6 bg-card rounded-2xl shadow-warm p-5 max-w-[200px]"
          >
            <div className="font-display text-2xl text-primary mb-1">Est. 2013</div>
            <div className="text-xs text-muted-foreground">A home kitchen, two ovens, and one big dream.</div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">Meet The Baker</span>
          <h2 className="mt-4 text-4xl md:text-5xl text-cocoa text-balance">
            Hi, I'm <em className="text-primary">Andrea Serena Mariano</em> — but you can call me <em className="text-primary">Dambie</em>.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            I started Tahanang Tamis from my tiny kitchen with one mixer, two hand-me-down loaf
            tins, and the belief that the best bakes are the ones made slowly, with care — the
            way my lola taught me back home.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Every order that leaves my door is something I'd happily put on my own family's
            table — that's the only standard I bake to. Salamat for letting me share a little
            piece of my home with yours.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="font-display text-3xl text-primary italic">— Dambie</div>
            <div className="h-px flex-1 bg-border" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
