import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import './App.css';

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="app-container">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="footer-bar">
        <div className="container footer-container">
          <div className="footer-brand">
            <span className="brand-logo">SHAMINA<span>.S</span></span>
            <p className="brand-desc">ECE & Software Engineer Portfolio</p>
          </div>
          
          <div className="footer-copy">
            <p>&copy; {currentYear} Shamina S. Built with React & Vanilla CSS.</p>
            <p className="footer-credits">Designed with premium aesthetics & developer precision.</p>
          </div>
        </div>
      </footer>

      <style>{`
        .footer-bar {
          background-color: #08090d;
          border-top: 1px solid var(--glass-border);
          padding: 3rem 0;
          text-align: left;
        }

        .footer-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 2rem;
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .brand-logo {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-main);
          letter-spacing: 0.5px;
        }

        .brand-logo span {
          color: var(--primary);
        }

        .brand-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .footer-copy {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          text-align: right;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .footer-credits {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.2);
        }

        @media (max-width: 768px) {
          .footer-container {
            flex-direction: column;
            text-align: center;
            align-items: center;
          }
          .footer-copy {
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
