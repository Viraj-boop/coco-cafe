import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-32 px-6 md:px-12 bg-[#050505] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="h-[1px] w-12 bg-[var(--color-accent)]" />
            <span className="uppercase tracking-widest text-sm text-[var(--color-accent)]">
              Our Story
            </span>
          </div>

          <h2 className="font-serif text-5xl md:text-7xl leading-[1.1] font-light">
            A Symphony of <br />
            <span className="italic text-white/70">Flavors</span>
          </h2>

          <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-lg">
            Located in the heart of Sindhu Nagar, Bhilwara, Coco Cafe is not
            just a destination; it's an experience. We meticulously blend the
            bold, vibrant spices of Mexican cuisine with the delicate, intricate
            techniques of Chinese culinary arts.
          </p>

          <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-lg">
            Paired with our artisanal coffee, roasted to perfection, every visit
            promises a journey that tantalizes the senses and leaves a lasting
            impression.
          </p>

          <div className="pt-8 grid grid-cols-2 gap-8 border-t border-white/10">
            <div>
              <div className="text-4xl font-serif text-[var(--color-accent)] mb-2">
                4.3
              </div>
              <div className="text-sm uppercase tracking-widest text-white/50">
                Average Rating
              </div>
            </div>
            <div>
              <div className="text-4xl font-serif text-[var(--color-accent)] mb-2">
                228+
              </div>
              <div className="text-sm uppercase tracking-widest text-white/50">
                Happy Guests
              </div>
            </div>
          </div>
        </motion.div>

        {/* Image Grid */}
        <div className="relative h-[600px] w-full hidden md:block">
          <motion.div
            style={{ y: y1 }}
            className="absolute top-0 right-0 w-2/3 h-[400px] rounded-2xl overflow-hidden shadow-2xl z-10"
          >
            <img
              src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2071&auto=format&fit=crop"
              alt="Cafe Atmosphere"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            style={{ y: y2 }}
            className="absolute bottom-0 left-0 w-1/2 h-[300px] rounded-2xl overflow-hidden shadow-2xl z-20 border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop"
              alt="Culinary Creation"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
