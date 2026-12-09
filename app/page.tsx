import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Design from "./components/Design";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: 64 }}>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Design />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
