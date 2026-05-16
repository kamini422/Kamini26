import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import living1 from "@/assets/gallery-living_1.jpg";
import living2 from "@/assets/gallery-living_2.jpg";
import kitchen1 from "@/assets/gallery-kitchen_1.jpg";
import kitchen2 from "@/assets/gallery-kitchen_2.jpg";
import bedroom1 from "@/assets/gallery-bedroom_1.jpg";
import bedroom2 from "@/assets/gallery-bedroom_2.jpg";
import bathroom from "@/assets/gallery-bathroom.jpg";
import office from "@/assets/gallery-office.jpg";

type Category = "All" | "Living Room" | "Kitchen" | "Bedroom" | "Bathroom" | "Office Space";

const categories: Category[] = ["All", "Living Room", "Kitchen", "Bedroom", "Bathroom", "Office Space"];

const galleryItems = [
  { id: 1, src: living1, category: "Living Room", price: "₹25,000" },
  { id: 2, src: living2, category: "Living Room", price: "₹30,000" },
  { id: 3, src: kitchen1, category: "Kitchen", price: "₹20,000" },
  { id: 4, src: kitchen2, category: "Kitchen", price: "₹18,000" },
  { id: 5, src: bedroom1, category: "Bedroom", price: "₹15,000" },
  { id: 6, src: bedroom2, category: "Bedroom", price: "₹22,000" },
  { id: 7, src: bathroom, category: "Bathroom", price: "₹10,000" },
  { id: 8, src: office, category: "Office Space", price: "₹28,000" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = activeCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">Our Portfolio</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-8" />
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm uppercase tracking-wider transition-colors ${
                  activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map(item => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
                onClick={() => setSelectedImage(item.src)}
              >
                <img src={item.src} alt={item.category} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-primary text-sm uppercase tracking-widest font-medium mb-1">{item.category}</span>
                  <span className="text-foreground text-lg font-serif">Starting at {item.price}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <button className="absolute top-6 right-6 text-white hover:text-primary transition-colors">
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
