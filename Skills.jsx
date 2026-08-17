import { useState } from 'react';
import { Terminal, Code, Cpu, Hammer, Check } from 'lucide-react';

export default function Skills() {
  const categories = [
    { id: 'all', name: 'All Skills', icon: Code },
    { id: 'prog', name: 'Programming', icon: Terminal },
    { id: 'web', name: 'Web & UI/UX', icon: Code },
    { id: 'embedded', name: 'Embedded & IoT', icon: Cpu },
    { id: 'tools', name: 'Tools & Software', icon: Hammer },
  ];

  const skillList = [
    // Programming
    { name: 'Python', category: 'prog', level: 'Intermediate' },
    { name: 'C', category: 'prog', level: 'Intermediate' },
    { name: 'C++', category: 'prog', level: 'Intermediate' },
    { name: 'Java', category: 'prog', level: 'Basics' },
    { name: 'Embedded C', category: 'prog', level: 'Basics' },
    
    // Web & UI/UX
    { name: 'HTML & CSS', category: 'web', level: 'Advanced' },
    { name: 'UI/UX Design', category: 'web', level: 'Advanced' },
    { name: 'Figma Prototyping', category: 'web', level: 'Advanced' },
    { name: 'Wireframing', category: 'web', level: 'Advanced' },
    { name: 'Canva', category: 'web', level: 'Intermediate' },
    
    // Embedded & IoT
    { name: 'Microprocessors (8085, 8086)', category: 'embedded', level: 'Intermediate' },
    { name: 'Raspberry Pi', category: 'embedded', level: 'Intermediate' },
    { name: 'Sensor Integration', category: 'embedded', level: 'Advanced' },
    { name: 'Embedded Systems', category: 'embedded', level: 'Advanced' },
    
    // Tools & Software
    { name: 'MATLAB', category: 'tools', level: 'Intermediate' },
    { name: 'Cadence', category: 'tools', level: 'Basics' },
    { name: 'PSPICE', category: 'tools', level: 'Intermediate' },
    { name: 'Arduino IDE', category: 'tools', level: 'Advanced' },
    { name: 'GitHub', category: 'tools', level: 'Advanced' },
    { name: 'VS Code', category: 'tools', level: 'Advanced' }
  ];

  const [activeTab, setActiveTab] = useState('all');

  const filteredSkills = activeTab === 'all' 
    ? skillList 
    : skillList.filter(skill => skill.category === activeTab);

  const getCategoryTheme = (cat) => {
    switch (cat) {
      case 'prog':
        return { color: 'var(--primary)', glow: 'var(--shadow-glow-cyan)', label: 'Programming' };
      case 'web':
        return { color: 'var(--secondary)', glow: 'var(--shadow-glow-pink)', label: 'Web & UI/UX' };
      case 'embedded':
        return { color: 'var(--accent)', glow: 'var(--shadow-glow-green)', label: 'Embedded & IoT' };
      case 'tools':
        return { color: '#f59e0b', glow: '0 0 20px rgba(245, 158, 11, 0.25)', label: 'Tools & Software' };
      default:
        return { color: 'var(--primary)', glow: 'var(--shadow-glow-cyan)', label: '' };
    }
  };

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <h2 className="section-title" id="skills-section-heading">My Skills</h2>

        {/* Tab Filters */}
        <div className="skills-tabs" id="skills-tabs-container">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                className={`tab-btn ${activeTab === cat.id ? 'active' : ''}`}
                onClick={() => setActiveTab(cat.id)}
                id={`skills-tab-btn-${cat.id}`}
              >
                <Icon size={16} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid" id="skills-grid-display">
          {filteredSkills.map((skill, index) => {
            const theme = getCategoryTheme(skill.category);
            return (
              <div 
                key={index} 
                className="skill-card glass-card"
                style={{ '--hover-color': theme.color }}
                id={`skill-card-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                <div className="skill-info">
                  <div className="skill-top">
                    <span className="skill-cat-tag" style={{ color: theme.color, borderColor: `${theme.color}33`, backgroundColor: `${theme.color}0d` }}>
                      {theme.label}
                    </span>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                  <h3 className="skill-name">{skill.name}</h3>
                </div>
                <div className="skill-indicator">
                  <div className="indicator-dot" style={{ backgroundColor: theme.color, boxShadow: theme.glow }} />
                  <span className="check-text"><Check size={12} style={{ color: theme.color }} /> Verified</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .skills-section {
          background-color: var(--bg-dark);
          position: relative;
        }

        .skills-tabs {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .tab-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--glass-border);
          color: var(--text-muted);
          padding: 0.6rem 1.4rem;
          border-radius: 50px;
          cursor: pointer;
          font-family: var(--font-heading);
          font-weight: 500;
          font-size: 0.9rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .tab-btn:hover {
          color: var(--text-main);
          border-color: rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.05);
        }

        .tab-btn.active {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: #050608;
          border: none;
          box-shadow: var(--shadow-glow-cyan);
          font-weight: 600;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.5rem;
        }

        .skill-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-align: left;
          height: 100%;
          border: 1px solid var(--glass-border);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .skill-card:hover {
          transform: translateY(-5px);
          border-color: var(--hover-color);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
        }

        .skill-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.8rem;
        }

        .skill-cat-tag {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          border: 1px solid;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .skill-level {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .skill-name {
          font-family: var(--font-heading);
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--text-main);
          margin-bottom: 1rem;
        }

        .skill-indicator {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-top: 1px solid var(--glass-border);
          padding-top: 0.8rem;
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .indicator-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .check-text {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
      `}</style>
    </section>
  );
}
