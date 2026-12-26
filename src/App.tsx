import { useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Labs from "./components/Labs";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";
import ParticleField from "./components/ParticleField";
import CursorSpotlight from "./components/CursorSpotlight";
import { useSectionTransition } from "./hooks/useSectionTransition";
import { useScroll3D } from "./hooks/useScroll3D";
import { useGlobalCardTilt } from "./hooks/useGlobalCardTilt";
import { usePortfolioEditor } from "./context/PortfolioEditorContext";
import "./components/TransitionViewport.css";

const App = () => {
  const { state } = usePortfolioEditor();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const horizonRef = useRef<HTMLDivElement | null>(null);

  useSectionTransition(stageRef, horizonRef);
  useScroll3D(state.style.enable3DJump);
  useGlobalCardTilt();

  return (
    <>
      <a href="#about" className="skip-link">
        Skip to main content
      </a>
      <div className="fluid-backdrop" aria-hidden="true">
        <span className="fluid-orb fluid-orb--a" />
        <span className="fluid-orb fluid-orb--b" />
        <span className="fluid-orb fluid-orb--c" />
      </div>
      <div className="ambient-grid" aria-hidden="true" />
      <ParticleField />
      <CursorSpotlight />
      <div className="app-root">
        <Navbar />
        <div className="transition-horizon" ref={horizonRef} aria-hidden="true" />

        <div className="transition-viewport">
          <div className="transition-stage" ref={stageRef}>
            <main>
              {state.visibility.hero && <Hero />}
              {state.visibility.about && (
                <>
                  <div className="section-divider" aria-hidden="true" />
                  <About />
                </>
              )}
              {state.visibility.skills && (
                <>
                  <div className="section-divider" aria-hidden="true" />
                  <Skills />
                </>
              )}
              {state.visibility.projects && (
                <>
                  <div className="section-divider" aria-hidden="true" />
                  <Projects />
                </>
              )}
              {state.visibility.labs && (
                <>
                  <div className="section-divider" aria-hidden="true" />
                  <Labs />
                </>
              )}
              {state.visibility.credentials && (
                <>
                  <div className="section-divider" aria-hidden="true" />
                  <Credentials />
                </>
              )}
            </main>
            {state.visibility.contact && <Contact />}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
