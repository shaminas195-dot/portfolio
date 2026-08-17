import { Award, ShieldAlert, Cpu, Hammer, Printer, HelpCircle } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: 'Design Thinking – A Primer',
      issuer: 'NPTEL Certification',
      type: 'cert'
    },
    {
      title: 'Design, Technology and Innovation',
      issuer: 'NPTEL Certification',
      type: 'cert'
    },
    {
      title: '5G Technology',
      issuer: 'Vaan Megam Networks Technical Certification',
      type: 'cert'
    }
  ];

  const workshops = [
    {
      title: 'Drone Design and Assembly',
      desc: 'Hands-on Workshop',
      icon: Cpu,
      color: 'var(--accent)'
    },
    {
      title: 'Reverse Engineering Workshop',
      desc: 'Interactive workshop focusing on teardown and schematic reconstruction.',
      icon: ShieldAlert,
      color: 'var(--secondary)'
    },
    {
      title: 'Robotics Workshop',
      desc: 'Hands-on hardware assembly and Arduino control scripting.',
      icon: Award,
      color: 'var(--primary)'
    },
    {
      title: '3D Printing Workshop',
      desc: 'Vaayusastra Aerospace, IITM Research Park',
      icon: Printer,
      color: '#f59e0b'
    }
  ];

  return (
    <section className="section certifications-section" id="certifications">
      <div className="container">
        <h2 className="section-title" id="certifications-section-heading">Certifications & Workshops</h2>

        <div className="cert-work-grid">
          {/* Certifications Column */}
          <div className="cert-column">
            <h3 className="column-title" id="certifications-subheading">Professional Certifications</h3>
            <div className="cert-list">
              {certifications.map((cert, idx) => (
                <div key={idx} className="cert-card glass-card" id={`cert-card-${idx}`}>
                  <div className="cert-icon-box">
                    <Award size={22} />
                  </div>
                  <div className="cert-details">
                    <h4 className="cert-title">{cert.title}</h4>
                    <span className="cert-issuer">{cert.issuer}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Workshops Column */}
          <div className="work-column">
            <h3 className="column-title" id="workshops-subheading">Workshops & Events</h3>
            <div className="work-grid">
              {workshops.map((work, idx) => {
                const Icon = work.icon;
                return (
                  <div 
                    key={idx} 
                    className="work-card glass-card" 
                    style={{ '--work-color': work.color }}
                    id={`workshop-card-${work.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  >
                    <div className="work-icon-box" style={{ color: work.color, backgroundColor: `${work.color}15`, borderColor: `${work.color}30` }}>
                      <Icon size={22} />
                    </div>
                    <div className="work-details">
                      <h4 className="work-title">{work.title}</h4>
                      <p className="work-desc">{work.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .certifications-section {
          background-color: var(--bg-dark);
          position: relative;
        }

        .cert-work-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 3rem;
          margin-top: 2rem;
        }

        .column-title {
          font-family: var(--font-heading);
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 2rem;
          text-align: left;
          position: relative;
          padding-left: 1rem;
        }

        .column-title::before {
          content: '';
          position: absolute;
          left: 0;
          top: 4px;
          bottom: 4px;
          width: 4px;
          background: var(--primary);
          border-radius: 2px;
        }

        .work-column .column-title::before {
          background: var(--secondary);
        }

        /* Certifications style */
        .cert-list {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .cert-card {
          padding: 1.5rem;
          display: flex;
          gap: 1.2rem;
          align-items: center;
          text-align: left;
          border: 1px solid var(--glass-border);
          transition: all 0.3s ease;
        }

        .cert-card:hover {
          border-color: var(--primary);
          transform: translateX(5px);
        }

        .cert-icon-box {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: rgba(0, 242, 254, 0.1);
          color: var(--primary);
          flex-shrink: 0;
        }

        .cert-title {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-main);
          margin-bottom: 0.2rem;
        }

        .cert-issuer {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        /* Workshops style */
        .work-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1.2rem;
        }

        .work-card {
          padding: 1.5rem;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          border: 1px solid var(--glass-border);
          transition: all 0.3s ease;
        }

        .work-card:hover {
          border-color: var(--work-color);
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0,0,0,0.4);
        }

        .work-icon-box {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 10px;
          border: 1px solid;
          align-self: flex-start;
        }

        .work-title {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 0.4rem;
        }

        .work-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        @media (max-width: 992px) {
          .cert-work-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
}
