import { motion } from "framer-motion";
import { Wheat, Heart, Clock } from "lucide-react";

const values = [
  { icon: Wheat, title: "Real Ingredients", desc: "Stone-milled flour, farm butter, free-range eggs — nothing artificial, ever." },
  { icon: Heart, title: "Made With Love", desc: "Every loaf and pastry is mixed, shaped and baked by hand in our home kitchen." },
  { icon: Clock, title: "Fresh Daily", desc: "We bake in small batches each morning so you get it warm, soft and at its best." },
];

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blush/30 blur-3xl -z-10" />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">Our Story</span>
          <h2 className="mt-4 text-4xl md:text-5xl text-cocoa text-balance">
            From our kitchen, <em className="text-primary">to your table</em>.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            What began as Sunday mornings rolling out dough with grandma has grown into
            a tiny home bakery built on the same simple recipes, the same patient hands,
            and the same belief — that food made from scratch always tastes a little better.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group p-8 rounded-3xl bg-card border border-border shadow-card hover:shadow-warm hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary text-primary grid place-items-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <v.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl text-cocoa mb-2">{v.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
