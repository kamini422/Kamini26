import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import hero1 from "@/assets/hero_1.jpg";
import hero2 from "@/assets/hero_2.jpg";
import hero3 from "@/assets/hero_3.jpg";

const images = [hero1, hero2, hero3];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative w-full h-[100dvh] overflow-hidden bg-background">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Luxury Interior Design"
        />
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-black/20" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="uppercase tracking-[0.3em] text-primary mb-4 text-sm md:text-base"
        >
          Designing Elegant Living
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl max-w-4xl text-foreground font-semibold leading-tight drop-shadow-lg"
        >
          Transform Your Dream Home
        </motion.h1>

        <motion.a
          href="#gallery"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-10 px-8 py-4 bg-primary text-primary-foreground text-sm uppercase tracking-widest rounded-full hover:bg-primary/90 transition-all hover:scale-105"
        >
          Explore Portfolio
        </motion.a>
      </div>
    </section>
  );
}
