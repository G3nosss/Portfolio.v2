import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      {/* Fixed navigation */}
      <Navbar />

      {/* ─── Scrollytelling zone (500vh) ─── */}
      {/* Wrapper holds both canvas and overlay at the same position */}
      <div className="relative">
        <ScrollyCanvas />
        <Overlay />
      </div>

      {/* ─── Content sections appear after scroll zone ─── */}
      <Projects />
      <About />
      <TechStack />
      <Contact />
      <Footer />
    </main>
  );
}
