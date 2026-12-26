import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import AvatarAssistant from "./components/AvatarAssistant";
import Hero from "./pages/Hero";
import About from "./pages/About";
import EngineeringStack from "./pages/EngineeringStack";
import Projects from "./pages/Projects";
import Academic from "./pages/Academic";
import Achievements from "./pages/Achievements";
import Journey from "./pages/Journey";
import Contact from "./pages/Contact";
import AdventureWorld from "./world/AdventureWorld";

function MainPortfolio() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  const handleModalChange = useCallback((open) => {
    setIsModalOpen(open);
  }, []);

  // Scroll smoothly to target section when navigating back via hash link
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <EngineeringStack />
        <Projects onModalChange={handleModalChange} />
        <Academic />
        <Achievements onModalChange={handleModalChange} />
        <Journey />
        <Contact />
      </main>

      <footer
        style={{
          textAlign: "center",
          padding: "2rem",
          borderTop: "1px solid var(--border)",
          color: "var(--text-dim)",
          fontSize: "0.8rem",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        Designed &amp; built by Dharssiga K · {new Date().getFullYear()}
      </footer>

      {/* Draggable, resizable bottom-left animated avatar with click-to-explain bubble */}
      <AvatarAssistant isModalOpen={isModalOpen} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPortfolio />} />
        <Route path="/classic" element={<MainPortfolio />} />
        <Route path="/world" element={<AdventureWorld />} />
        <Route path="*" element={<MainPortfolio />} />
      </Routes>
    </BrowserRouter>
  );
}
