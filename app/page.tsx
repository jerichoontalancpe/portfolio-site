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
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <Design />
      <Contact />

      <footer className="border-t border-[#38bdf8]/8 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[#64748b] text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#38bdf8] to-[#818cf8] flex items-center justify-center text-xs font-bold text-white">
              JO
            </div>
            <span>Jericho Ontalan · Pre-Sales Technical Engineer</span>
          </div>
          <div className="flex gap-5">
            <a href="mailto:jerichoontalancpe@gmail.com" className="hover:text-[#38bdf8] transition-colors">Email</a>
            <a href="https://www.linkedin.com/in/jericho-ontalan-ab622b312/" target="_blank" rel="noopener noreferrer" className="hover:text-[#38bdf8] transition-colors">LinkedIn</a>
            <a href="https://github.com/jerichoontalancpe" target="_blank" rel="noopener noreferrer" className="hover:text-[#38bdf8] transition-colors">GitHub</a>
            <a href="/Ontalan-Jericho-CV-2026.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-[#38bdf8] transition-colors">CV</a>
          </div>
          <span className="text-xs">© 2026 · Built with Next.js & Tailwind</span>
        </div>
      </footer>
    </main>
  );
}
