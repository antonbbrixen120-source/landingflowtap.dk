export const dynamic = "force-dynamic";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductShowcase from "./components/ProductShowcase";
import Benefits from "./components/Benefits";
import Cases from "./components/Cases";
import Contact from "./components/Contact";

export default function Page() {
  return (
    <>
      <Navbar />
      <Hero />

      <main>
        <ProductShowcase />
        <Benefits />
        <Cases />
        <Contact />
      </main>
    </>
  );
}