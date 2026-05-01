import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Croissant } from "lucide-react";

const STORAGE_KEY = "tt_splash_seen";

export const SplashScreen = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem(STORAGE_KEY);
    if (!seen) {
      setShow(true);
      sessionStorage.setItem(STORAGE_KEY, "1");
      const t = setTimeout(() => setShow(false), 2600);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] grid place-items-center gradient-warm overflow-hidden"
        >
          {/* Floating decorations */}
          <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-blush blur-3xl opacity-70 animate-float" />
          <div className="absolute bottom-20 right-10 w-52 h-52 rounded-full bg-butter blur-3xl opacity-60 animate-float" style={{ animationDelay: "1.5s" }} />

          <div className="relative text-center px-6">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.1 }}
              className="mx-auto grid place-items-center w-24 h-24 rounded-full bg-card text-primary shadow-warm mb-8"
            >
              <Croissant className="w-12 h-12" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="font-display text-5xl md:text-7xl text-cocoa font-semibold"
            >
              Tahanang <em className="text-primary">Tamis</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-4 text-muted-foreground text-base md:text-lg tracking-wide"
            >
              Home of Sweetness — baked with love by Dambie
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.2, duration: 1.2, ease: "easeInOut" }}
              className="mt-8 mx-auto h-0.5 w-40 bg-primary/60 origin-left rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
