import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 mix-blend-difference"
    >
      <div className="text-xl font-serif tracking-widest uppercase">
        Coco <span className="text-[var(--color-accent)] italic">Bhilwara</span>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-widest">
        {["About", "Menu", "Reviews", "Location"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hover:text-[var(--color-accent)] transition-colors duration-300"
          >
            {item}
          </a>
        ))}
        <button className="border border-white/30 rounded-full px-6 py-2 hover:bg-white hover:text-black transition-all duration-300">
          Book a Table
        </button>
      </div>

      {/* Mobile Nav Toggle */}
      <button className="md:hidden z-50" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: "100%" }}
        className="fixed inset-0 bg-[#050505] z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
      >
        {["About", "Menu", "Reviews", "Location"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setIsOpen(false)}
            className="text-3xl font-serif hover:text-[var(--color-accent)] transition-colors duration-300"
          >
            {item}
          </a>
        ))}
      </motion.div>
    </motion.nav>
  );
}
