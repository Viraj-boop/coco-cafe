import { motion } from "motion/react";
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="location"
      className="bg-[#0a0a0a] pt-32 pb-12 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        {/* Brand */}
        <div className="lg:col-span-1">
          <h2 className="text-3xl font-serif tracking-widest uppercase mb-6">
            Coco <br />
            <span className="text-[var(--color-accent)] italic">Bhilwara</span>
          </h2>
          <p className="text-white/50 text-sm leading-relaxed max-w-xs font-light">
            A premium cafe experience blending Mexican zest, Chinese flair, and
            artisanal coffee in the heart of Bhilwara.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm uppercase tracking-widest text-[var(--color-accent)] mb-8">
            Contact Us
          </h3>
          <ul className="space-y-6 text-white/70 font-light text-sm">
            <li className="flex items-start gap-4">
              <MapPin
                size={18}
                className="text-[var(--color-accent)] mt-1 flex-shrink-0"
              />
              <span>
                Near Pc Education, Sindhu Nagar,
                <br />
                Bhilwara, Rajasthan
              </span>
            </li>
            <li className="flex items-center gap-4">
              <Phone
                size={18}
                className="text-[var(--color-accent)] flex-shrink-0"
              />
              <span>+91 98765 43210</span>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h3 className="text-sm uppercase tracking-widest text-[var(--color-accent)] mb-8">
            Opening Hours
          </h3>
          <ul className="space-y-4 text-white/70 font-light text-sm">
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span>Mon - Fri</span>
              <span>10:00 AM - 11:00 PM</span>
            </li>
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span>Sat - Sun</span>
              <span>09:00 AM - 11:30 PM</span>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-sm uppercase tracking-widest text-[var(--color-accent)] mb-8">
            Follow Us
          </h3>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, idx) => (
              <a
                key={idx}
                href="#"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-black transition-all duration-300"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 uppercase tracking-widest">
        <p>
          &copy; {new Date().getFullYear()} Coco Bhilwara Cafe. All rights
          reserved.
        </p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
