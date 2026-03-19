import { motion } from "motion/react";
import { useState } from "react";

const menuItems = [
  {
    title: "Artisanal Coffee",
    description: "Sourced from the finest beans, roasted to perfection.",
    price: "₹150",
    image:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2069&auto=format&fit=crop",
  },
  {
    title: "Mexican Tacos",
    description: "Authentic flavors, fresh ingredients, vibrant spices.",
    price: "₹250",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=1980&auto=format&fit=crop",
  },
  {
    title: "Szechuan Noodles",
    description: "Spicy, savory, and perfectly balanced Chinese classic.",
    price: "₹220",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1992&auto=format&fit=crop",
  },
  {
    title: "Signature Burrito",
    description: "A hearty blend of beans, rice, and our secret salsa.",
    price: "₹280",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=1964&auto=format&fit=crop",
  },
];

export default function Menu() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="menu" className="py-32 px-6 md:px-12 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-[var(--color-accent)]" />
              <span className="uppercase tracking-widest text-sm text-[var(--color-accent)]">
                Our Menu
              </span>
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[1.1] font-light">
              Culinary <br />
              <span className="italic text-white/70">Masterpieces</span>
            </h2>
          </div>
          <button className="mt-8 md:mt-0 border border-white/30 rounded-full px-8 py-3 hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest text-sm">
            View Full Menu
          </button>
        </div>

        <div className="grid grid-cols-1 gap-0 border-t border-white/10">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative py-12 border-b border-white/10 flex flex-col md:flex-row justify-between md:items-center cursor-pointer overflow-hidden"
            >
              {/* Hover Background Image Reveal */}
              <div
                className={`absolute inset-0 z-0 transition-opacity duration-700 ease-in-out ${hoveredIndex === index ? "opacity-20" : "opacity-0"}`}
                style={{
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />

              <div className="relative z-10 flex-1 pr-8">
                <h3 className="text-3xl md:text-5xl font-serif font-light group-hover:text-[var(--color-accent)] transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="mt-4 text-white/50 text-lg max-w-md font-light">
                  {item.description}
                </p>
              </div>

              <div className="relative z-10 mt-6 md:mt-0 flex items-center gap-8">
                <span className="text-2xl font-serif text-[var(--color-accent)]">
                  {item.price}
                </span>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
