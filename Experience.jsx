import { Briefcase, Calendar, MapPin, Sparkles } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      id: 1,
      role: 'Full Stack Web Development Intern',
      company: 'SBV Technologies Pvt Ltd',
      duration: '09/2025 - 10/2025',
      location: 'Chennai, Tamil Nadu',
      project: 'Full Stack Web Application Development',
      highlights: [
        'Developed frontend and backend modules for responsive web applications.',
        'Applied SDLC practices including design, development, and testing.',
        'Integrated dynamic features and optimized application performance.',
        'Built scalable and user-friendly web interfaces.'
      ],
      color: 'var(--primary)',
      isLeft: true
    },
    {
      id: 2,
      role: 'UI/UX Design Intern',
      company: 'ThisUx Pvt Ltd',
      duration: '08/2024 - 10/2024 (13 Days)',
      location: 'Chennai, Tamil Nadu',
      project: 'ServeNow – Restaurant Food Ordering Mobile App',
      highlights: [
        'Designed a user-friendly mobile application interface for seamless food ordering experience.',
        'Created wireframes and high-fidelity prototypes using Figma.',
        'Focused on intuitive navigation, user flow, and visual hierarchy.',
        'Improved user experience by applying user-centered design principles.',
        'Developed interactive design screens for menu browsing, cart, and checkout process.'
      ],
      color: 'var(--secondary)',
      isLeft: false
    }
  ];

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <h2 className="section-title" id="experience-section-heading">Work Experience</h2>

        <div className="timeline" id="experience-timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className={`timeline-item ${exp.isLeft ? 'left' : 'right'}`}>
              <div className="timeline-dot" style={{ borderColor: exp.color }} />
              
              <div className="timeline-content glass-card exp-card">
                <div className="exp-header">
                  <div className="exp-icon-wrapper" style={{ backgroundColor: `${exp.color}15`, border: `1px solid ${exp.color}40`, color: exp.color }}>
                    <Briefcase size={20} />
                  </div>
                  <div className="exp-header-info">
                    <h3 className="exp-role">{exp.role}</h3>
                    <h4 className="exp-company">{exp.company}</h4>
                  </div>
                </div>

                <div className="exp-meta">
                  <span className="exp-meta-item"><Calendar size={14} /> {exp.duration}</span>
                  <span className="exp-meta-item"><MapPin size={14} /> {exp.location}</span>
                </div>

                {exp.project && (
                  <div className="exp-project">
                    <span className="project-label">Project:</span>
                    <span className="project-name">{exp.project}</span>
                  </div>
                )}

                <ul className="exp-highlights-list">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="exp-highlight-item">
                      <Sparkles size={13} className="bullet-icon" style={{ color: exp.color }} />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .experience-section {
          background-color: #0d0e15;
          position: relative;
        }

        .exp-card {
          padding: 2rem;
          transition: all 0.3s ease;
          text-align: left;
        }

        .exp-header {
          display: flex;
          gap: 1rem;
          align-items: center;
          margin-bottom: 1rem;
        }

        .exp-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 10px;
          flex-shrink: 0;
        }

        .exp-header-info {
          display: flex;
          flex-direction: column;
        }

        .exp-role {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-main);
          line-height: 1.3;
        }

        .exp-company {
          font-size: 0.95rem;
          color: var(--text-muted);
          font-weight: 500;
          margin-top: 0.2rem;
        }

        .exp-meta {
          display: flex;
          gap: 1.5rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 1.2rem;
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 0.8rem;
          flex-wrap: wrap;
        }

        .exp-meta-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .exp-project {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }

        .project-label {
          font-weight: 600;
          color: var(--text-main);
        }

        .project-name {
          color: var(--primary);
          font-weight: 500;
        }

        .exp-highlights-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .exp-highlight-item {
          display: flex;
          gap: 0.6rem;
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .exp-highlight-item span {
          line-height: 1.4;
        }

        .bullet-icon {
          flex-shrink: 0;
          margin-top: 4px;
        }

        @media (max-width: 768px) {
          .exp-card {
            padding: 1.5rem;
          }
          .exp-role {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </section>
  );
}
