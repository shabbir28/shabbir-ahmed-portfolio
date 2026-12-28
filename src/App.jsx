import { useEffect, useRef, useState } from 'react';
import { start, view } from './motion/engine.js';
import Loader from './components/Loader.jsx';
import Hero from './components/Hero.jsx';
import Process from './components/Process.jsx';
import ProjectCount from './components/ProjectCount.jsx';
import Projects from './components/Projects.jsx';
import Technologies from './components/Technologies.jsx';
import Skills from './components/Skills.jsx';
import Services from './components/Services.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const content = useRef(null);
  const [loading, setLoading] = useState(() => !view.still && !location.hash);

  // the sections register their animations as they mount; this starts the one clock that drives them
  useEffect(() => start(content.current), []);

  return (
    <div className={loading ? 'intro' : undefined}>
      <div className="first">
        <Hero />
        <div className="over" ref={content}>
          <Process />
          <ProjectCount />
          <Projects />
          <Technologies />
          <Experience />
          <Skills />
          <Services />
        </div>
      </div>
      <Contact />
      {loading && <Loader onDone={() => setLoading(false)} />}
    </div>
  );
}
