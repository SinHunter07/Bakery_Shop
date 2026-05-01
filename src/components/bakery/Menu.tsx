import { motion } from "framer-motion";
import basque from "@/assets/product-basque-cheesecake.jpg";
import basqueSlice from "@/assets/product-basque-slice.jpg";
import pretzels from "@/assets/product-pretzels.jpg";
import bagels from "@/assets/product-bagels.jpg";
import miniCheesecakes from "@/assets/product-mini-cheesecakes.jpg";
import bananaBread from "@/assets/product-banana-bread.jpg";
import chocChipMuffins from "@/assets/product-choc-chip-muffins.jpg";
import doubleChocCookies from "@/assets/product-double-choc-cookies.jpg";

<<<<<<< HEAD
const items = [[
=======
const items = [
>>>>>>> 34274fb (update browserslist database)
  { img: basque, name: "Basque Cheesecake", desc: "Burnished, caramelised top with a creamy, custardy centre.", price: "100PHP", tag: "Signature" },
  { img: basqueSlice, name: "Basque Slice", desc: "A generous slice of our signature Basque — silky and rich.", price: "150PHP", tag: "Loved" },
  { img: pretzels, name: "Soft Pretzels", desc: "Hand-twisted, lye-bathed and baked till deeply golden.", price: "50PHP", tag: "Warm" },
  { img: bagels, name: "Sesame Bagels", desc: "Boiled then baked, chewy crust crowned with toasted sesame.", price: "200PHP", tag: "Daily" },
  { img: miniCheesecakes, name: "Mini Cheesecakes", desc: "Personal-size baked cheesecakes in rustic parchment cups.", price: "150PHP", tag: "Sweet" },
  { img: bananaBread, name: "Choc Chip Banana Bread", desc: "Moist, ripe-banana loaf studded with melty chocolate chips.", price: "80PHP", tag: "Loved" },
  { img: chocChipMuffins, name: "Choc Chip Muffins", desc: "Tall, bakery-style muffins loaded with milk chocolate chips.", price: "100PHP", tag: "Daily" },
  { img: doubleChocCookies, name: "Double Chocolate Cookies", desc: "Fudgy cocoa cookies with pockets of dark chocolate chips.", price: "120PHP", tag: "Sweet" },
];

export const Menu = () => {
  return (
    <section id="menu" className="py-24 md:py-32 gradient-soft">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">The Menu</span>
          <h2 className="mt-4 text-4xl md:text-5xl text-cocoa text-balance">
            Today's <em className="text-primary">freshly baked</em> goods.
          </h2>
          <p className="mt-5 text-muted-foreground">
            A small, ever-changing selection — because we'd rather bake a few things beautifully than many things in a hurry.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {items.map((item, i) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-warm transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  width={768}
                  height={576}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background/90 backdrop-blur text-xs font-medium text-primary">
                  {item.tag}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <h3 className="text-xl text-cocoa">{item.name}</h3>
                  <span className="font-display text-lg text-primary font-semibold">{item.price}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
