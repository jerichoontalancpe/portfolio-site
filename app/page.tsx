import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Design from "./components/Design";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <Design />
      <Contact />
      <footer className="text-center py-6 text-[#94a3b8] text-sm border-t border-[#111827]">
        <div className="flex justify-center gap-6 mb-2">
          <a href="mailto:jerichoontalancpe@gmail.com" className="hover:text-[#3b82f6] transition-colors">Email</a>
          <a href="https://www.linkedin.com/in/jericho-ontalan-ab622b312/" target="_blank" rel="noopener noreferrer" className="hover:text-[#3b82f6] transition-colors">LinkedIn</a>
          <a href="/Ontalan-Jericho-CV-2026.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-[#3b82f6] transition-colors">CV</a>
        </div>
        © 2026 Jericho Ontalan. Built with Next.js & Tailwind.
      </footer>
    </main>
  );
}
