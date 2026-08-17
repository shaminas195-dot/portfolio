import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <h2 className="section-title" id="about-section-heading">About Me</h2>
        
        <div className="about-grid">
          <div className="about-text-content glass-card">
            <h3 className="about-subtitle" id="about-intro-subtitle">Professional Profile</h3>
            <p className="about-paragraph">
              I am an innovative and detail-oriented **Electronics and Communication Engineering** student with a strong passion for integrating hardware and software. Through academic learning and hands-on internships, I have cultivated skills in **embedded systems**, **IoT**, and **web technologies**.
            </p>
            <p className="about-paragraph">
              With experience in UI/UX design (Figma) and full-stack development (React, HTML/CSS, Backend integration), I aim to develop intelligent, visually engaging, and user-centric applications that solve real-world problems.
            </p>
            <div className="about-metrics">
              <div className="metric-card" id="metric-gpa">
                <span className="metric-num">7.74</span>
                <span className="metric-label">CGPA / 10</span>
              </div>
              <div className="metric-card" id="metric-projects">
                <span className="metric-num">3+</span>
                <span className="metric-label">Core Projects</span>
              </div>
              <div className="metric-card" id="metric-internships">
                <span className="metric-num">2</span>
                <span className="metric-label">Internships Done</span>
              </div>
            </div>
          </div>

          <div className="about-edu-content glass-card">
            <h3 className="about-subtitle" id="about-edu-subtitle">Education Background</h3>
            <div className="education-card" id="education-card-psvpec">
              <div className="edu-icon-wrapper">
                <GraduationCap size={24} className="edu-icon" />
              </div>
              <div className="edu-details">
                <h4 className="edu-degree">BE - Electronics & Communication Engineering</h4>
                <p className="edu-college">Prince Shri Venkateshwara Padmawathy Engineering College</p>
                <div className="edu-meta">
                  <span><MapPin size={14} /> Chennai, Tamil Nadu</span>
                  <span><Calendar size={14} /> 2022 - 2026</span>
                </div>
                <div className="edu-highlights">
                  <div className="edu-highlight-item">
                    <BookOpen size={14} />
                    <span>Focus on Microprocessors, Embedded systems, and Sensor integration.</span>
                  </div>
                  <div className="edu-highlight-item">
                    <BookOpen size={14} />
                    <span>Applied UI/UX practices to design system software interfaces.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          background-color: var(--bg-dark);
          position: relative;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 2rem;
          margin-top: 2rem;
        }

        .about-subtitle {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          color: var(--primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .about-paragraph {
          font-size: 1.05rem;
          color: var(--text-muted);
          margin-bottom: 1.2rem;
          line-height: 1.8;
          text-align: left;
        }

        .about-paragraph strong {
          color: var(--text-main);
          font-weight: 600;
        }

        .about-metrics {
          display: flex;
          gap: 1.5rem;
          margin-top: 2.5rem;
          flex-wrap: wrap;
        }

        .metric-card {
          flex: 1;
          min-width: 120px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          padding: 1.2rem;
          text-align: center;
          transition: all 0.3s ease;
        }

        .metric-card:hover {
          border-color: var(--secondary);
          background: rgba(217, 70, 239, 0.03);
          transform: translateY(-2px);
        }

        .metric-num {
          display: block;
          font-family: var(--font-heading);
          font-size: 2.2rem;
          font-weight: 700;
          color: var(--text-main);
          line-height: 1;
          margin-bottom: 0.3rem;
          background: linear-gradient(135deg, var(--text-main) 30%, var(--primary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .metric-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Education Card styles */
        .education-card {
          display: flex;
          gap: 1.2rem;
          text-align: left;
        }

        .edu-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: var(--accent);
          flex-shrink: 0;
        }

        .edu-details {
          display: flex;
          flex-direction: column;
        }

        .edu-degree {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-main);
          margin-bottom: 0.3rem;
        }

        .edu-college {
          font-size: 0.95rem;
          color: var(--text-muted);
          margin-bottom: 0.8rem;
        }

        .edu-meta {
          display: flex;
          gap: 1.5rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 1rem;
          flex-wrap: wrap;
        }

        .edu-meta span {
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .edu-highlights {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          border-left: 1px dashed var(--glass-border);
          padding-left: 1rem;
          margin-left: 0.2rem;
        }

        .edu-highlight-item {
          display: flex;
          gap: 0.5rem;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .edu-highlight-item span {
          line-height: 1.4;
        }

        .edu-highlight-item svg {
          color: var(--primary);
          flex-shrink: 0;
          margin-top: 2px;
        }

        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
