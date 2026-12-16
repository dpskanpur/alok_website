import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import RevealObserver from "@/components/ui/RevealObserver";
import Hero from "@/components/sections/Hero";
import Leadership from "@/components/sections/Leadership";
import Work from "@/components/sections/Work";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="relative z-10">
      <Header />
      <main id="main">
        <Hero />
        <Leadership />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </div>
  );
}
