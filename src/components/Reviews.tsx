import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Aarav Sharma",
    text: "The fusion of Mexican and Chinese is unbelievable. Best cafe in Bhilwara!",
    rating: 5,
  },
  {
    name: "Priya Patel",
    text: "Amazing ambiance and the coffee is just perfect. A must-visit place.",
    rating: 5,
  },
  {
    name: "Rohan Gupta",
    text: "Great food, excellent service. The tacos are out of this world.",
    rating: 4,
  },
  {
    name: "Sneha Desai",
    text: "Loved the vibe! It feels like a premium cafe in a metro city.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    text: "Highly recommend the Szechuan noodles. Will definitely come back.",
    rating: 4,
  },
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-32 bg-[#050505] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20 text-center">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-[var(--color-accent)]" />
          <span className="uppercase tracking-widest text-sm text-[var(--color-accent)]">
            Testimonials
          </span>
          <div className="h-[1px] w-12 bg-[var(--color-accent)]" />
        </div>
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.1] font-light">
          Words from our <br />
          <span className="italic text-white/70">Guests</span>
        </h2>
      </div>

      {/* Marquee Container */}
      <div className="relative flex overflow-x-hidden group">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          className="flex gap-8 px-4 w-max"
        >
          {/* Duplicate array for seamless loop */}
          {[...reviews, ...reviews, ...reviews, ...reviews].map(
            (review, idx) => (
              <div
                key={idx}
                className="w-[350px] md:w-[450px] p-10 rounded-3xl bg-[#121212] border border-white/5 flex-shrink-0 hover:border-[var(--color-accent)]/50 transition-colors duration-500"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={
                        i < review.rating
                          ? "fill-[var(--color-accent)] text-[var(--color-accent)]"
                          : "text-white/20"
                      }
                    />
                  ))}
                </div>
                <p className="text-xl font-serif text-white/80 leading-relaxed mb-8 italic">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-serif text-xl text-[var(--color-accent)]">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-sans text-sm uppercase tracking-widest">
                      {review.name}
                    </div>
                    <div className="text-xs text-white/40 mt-1">
                      Verified Guest
                    </div>
                  </div>
                </div>
              </div>
            ),
          )}
        </motion.div>
      </div>
    </section>
  );
}
