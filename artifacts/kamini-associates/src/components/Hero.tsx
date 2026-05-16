import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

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

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative w-full h-[100dvh] overflow-hidden">
      {/* Static first image — always visible immediately */}
      <img
        src={images[0]}
        alt="Interior Design"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      />

      {/* Animated slide transitions */}
      <AnimatePresence>
        {currentIndex !== 0 && (
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ zIndex: 1 }}
            alt="Interior Design Slide"
          />
        )}
      </AnimatePresence>

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 2,
          background: "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.22) 40%, rgba(0,0,0,0.68) 100%)"
        }}
      />

      {/* Hero Content — all visible immediately, animate in smoothly */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        style={{ zIndex: 3 }}
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-xs md:text-sm uppercase tracking-[0.45em] mb-4 font-light"
          style={{ color: "#c9a84c" }}
        >
          Designing Elegant Living
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.75 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl max-w-4xl font-semibold leading-tight"
          style={{ color: "#ffffff", textShadow: "0 2px 30px rgba(0,0,0,0.85)" }}
        >
          Transform Your<br className="hidden md:block" /> Dream Home
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-5 max-w-xl font-light text-base md:text-lg"
          style={{ color: "rgba(255,255,255,0.85)" }}
        >
          Premium interior design solutions crafted for your unique vision.
          <br className="hidden md:block" />
          Based in Bhandara, Maharashtra.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center"
        >
          <button
            onClick={() => scrollTo("#gallery")}
            className="px-9 py-4 text-sm uppercase tracking-widest rounded-full font-semibold transition-all hover:brightness-110 hover:scale-105 active:scale-95 shadow-lg"
            style={{ background: "#c9a84c", color: "#0f172a" }}
            data-testid="button-explore-portfolio"
          >
            Explore Portfolio
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="px-9 py-4 text-sm uppercase tracking-widest rounded-full font-medium border-2 text-white transition-all hover:bg-white/15 hover:scale-105 active:scale-95"
            style={{ borderColor: "rgba(255,255,255,0.7)" }}
            data-testid="button-get-quote"
          >
            Get a Quote
          </button>
        </motion.div>

        {/* Slide indicators */}
        <div className="absolute bottom-24 flex gap-2 items-center" style={{ zIndex: 4 }}>
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className="rounded-full transition-all duration-500"
              style={{
                height: "3px",
                width: i === currentIndex ? "32px" : "8px",
                background: i === currentIndex ? "#c9a84c" : "rgba(255,255,255,0.45)"
              }}
              data-testid={`slide-indicator-${i}`}
            />
          ))}
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-7 flex flex-col items-center gap-1" style={{ color: "rgba(255,255,255,0.5)" }}>
          <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ChevronDown size={16} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
