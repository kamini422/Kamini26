import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoPath from "@assets/ChatGPT_Image_May_9,_2026,_02_22_02_PM_1778856099954.png";

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500); // wait for fade out
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <img src={logoPath} alt="Kamini Associates Logo" className="w-32 h-32 object-contain mb-6" />
            <h1 className="text-3xl md:text-5xl font-serif text-primary tracking-widest text-center">
              KAMINI ASSOCIATES
            </h1>
            <p className="mt-4 text-muted-foreground uppercase tracking-widest text-sm">
              Designing Elegant Living
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
