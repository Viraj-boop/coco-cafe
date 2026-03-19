/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  return (
    <main className="bg-[#050505] min-h-screen text-white font-sans selection:bg-[var(--color-accent)] selection:text-black">
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Reviews />
      <Footer />
    </main>
  );
}
