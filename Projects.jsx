import { ExternalLink } from 'lucide-react';

const Github = ({ size = 20, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Figma = ({ size = 20, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 0 1 0 7H12V2z" />
    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 0 1-7 0z" />
  </svg>
);

export default function Projects() {
  const projects = [
    {
      id: 'serve-now',
      title: 'ServeNow – Food Ordering Mobile App',
      category: 'UI/UX Design',
      desc: 'Designed a high-fidelity mobile application interface for a multi-restaurant platform. Focused on intuitive navigation, user flow, menu browsing, cart, and a seamless checkout process.',
      tags: ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping', 'User Flow'],
      link: 'https://figma.com',
      linkLabel: 'Figma Prototype',
      iconType: 'figma',
      // Dynamic Visual layout representing App UI
      visual: (
        <div className="project-visual-ui figma-visual">
          <div className="phone-bezel">
            <div className="phone-screen">
              <div className="app-header-ui">
                <span className="app-logo-dot"></span>
                <span className="app-title-txt">ServeNow</span>
              </div>
              <div className="app-banner-ui">
                <span className="banner-txt">Hungry? Order Now</span>
              </div>
              <div className="app-menu-row">
                <span className="menu-dot active">🍔</span>
                <span className="menu-dot">🍕</span>
                <span className="menu-dot">🥤</span>
              </div>
              <div className="app-cart-card">
                <div className="cart-item-row">
                  <div className="item-color"></div>
                  <div className="item-txt">Burger Meal</div>
                </div>
                <div className="checkout-btn-ui">Confirm Order</div>
              </div>
            </div>
          </div>
        </div>
      ),
      color: 'var(--secondary)'
    },
    {
      id: 'mood-diary',
      title: 'Calming Mood Diary & Virtual Friend',
      category: 'Full Stack Web',
      desc: 'A personalized mood diary web app serving as a mental health tool. Integrates local storage logs, breathing exercises, bubble-wrap relaxation, and a "Virtual Friend" chat support.',
      tags: ['React', 'CSS', 'Local Storage', 'Mental Health', 'AI Chat'],
      link: '#',
      linkLabel: 'Open Local Project',
      github: 'https://github.com',
      iconType: 'web',
      visual: (
        <div className="project-visual-ui mood-visual">
          <div className="web-browser-mockup">
            <div className="browser-header">
              <span className="dot dot-r"></span>
              <span className="dot dot-y"></span>
              <span className="dot dot-g"></span>
            </div>
            <div className="browser-body">
              <div className="mood-header-ui">
                <span>Mood Diary</span>
                <span className="friend-status">online</span>
              </div>
              <div className="mood-chat-box">
                <div className="bubble received">How are you feeling today?</div>
                <div className="bubble sent">I am feeling happy!</div>
              </div>
              <div className="mood-breathing-circle">
                <div className="breath-inner"></div>
              </div>
            </div>
          </div>
        </div>
      ),
      color: 'var(--primary)'
    },
    {
      id: 'hotel-menu',
      title: 'ServeNow - Multi-Restaurant Web App',
      category: 'Full Stack Web',
      desc: 'A full stack restaurant catalog website. Features location-based pincode search, table pre-booking, delivery checkout flow, UPI/COD payments, and dynamic restaurant listings.',
      tags: ['React.js', 'Vite', 'State Management', 'UX Flow', 'Payments'],
      link: '#',
      linkLabel: 'Open Local Project',
      github: 'https://github.com',
      iconType: 'web',
      visual: (
        <div className="project-visual-ui hotel-visual">
          <div className="web-browser-mockup">
            <div className="browser-header">
              <span className="dot dot-r"></span>
              <span className="dot dot-y"></span>
              <span className="dot dot-g"></span>
            </div>
            <div className="browser-body">
              <div className="restaurant-grid-ui">
                <div className="rest-card-ui">
                  <div className="rest-img-placeholder">🍕 Chennai Spicy</div>
                  <div className="rest-details-ui">
                    <div className="rest-title-ui">Table Booking Available</div>
                    <div className="rest-pincode-ui">Pincode: 600001</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      color: 'var(--accent)'
    }
  ];

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <h2 className="section-title" id="projects-section-heading">Featured Projects</h2>
        
        <div className="projects-grid" id="projects-grid-container">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="project-card glass-card"
              style={{ '--project-color': project.color }}
              id={`project-card-${project.id}`}
            >
              {/* Stylized Visual Header (No Image Placeholders) */}
              <div className="project-visual-container">
                {project.visual}
              </div>

              {/* Card Details */}
              <div className="project-info-container">
                <div className="project-category-wrapper">
                  <span className="project-cat-badge" style={{ color: project.color, borderColor: `${project.color}33`, backgroundColor: `${project.color}0d` }}>
                    {project.category}
                  </span>
                </div>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.desc}</p>
                
                <div className="project-tags-list">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="project-tag-pill">{tag}</span>
                  ))}
                </div>

                <div className="project-links-row">
                  {project.iconType === 'figma' ? (
                    <a href={project.link} target="_blank" rel="noreferrer" className="project-action-link" style={{ color: project.color }}>
                      <Figma size={16} /> {project.linkLabel}
                    </a>
                  ) : (
                    <a href={project.link} className="project-action-link" style={{ color: project.color }}>
                      <ExternalLink size={16} /> {project.linkLabel}
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="project-github-link">
                      <Github size={16} /> Source Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .projects-section {
          background-color: #0d0e15;
          position: relative;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 2.5rem;
          margin-top: 2rem;
        }

        .project-card {
          padding: 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          border: 1px solid var(--glass-border);
          height: 100%;
        }

        .project-card:hover {
          border-color: var(--project-color);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
        }

        /* Visual Container for CSS Mockups */
        .project-visual-container {
          width: 100%;
          height: 220px;
          background: rgba(0, 0, 0, 0.4);
          border-bottom: 1px solid var(--glass-border);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .project-visual-ui {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }

        /* Figma UI Mockup */
        .figma-visual .phone-bezel {
          width: 120px;
          height: 200px;
          border: 6px solid #272a3d;
          border-radius: 20px;
          background: #0d0e15;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.5);
          position: relative;
        }

        .figma-visual .phone-screen {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 0.5rem;
          font-family: var(--font-body);
        }

        .app-header-ui {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          margin-bottom: 0.5rem;
        }

        .app-logo-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--secondary);
        }

        .app-title-txt {
          font-size: 0.55rem;
          color: var(--text-main);
          font-weight: 700;
        }

        .app-banner-ui {
          background: linear-gradient(135deg, var(--secondary), #f472b6);
          border-radius: 4px;
          padding: 0.3rem;
          text-align: center;
          margin-bottom: 0.5rem;
        }

        .banner-txt {
          font-size: 0.45rem;
          color: #fff;
          font-weight: 600;
        }

        .app-menu-row {
          display: flex;
          justify-content: space-around;
          margin-bottom: 0.5rem;
        }

        .menu-dot {
          font-size: 0.6rem;
          padding: 0.15rem;
          border-radius: 3px;
          background: rgba(255,255,255,0.05);
        }

        .menu-dot.active {
          background: rgba(219, 70, 239, 0.2);
          border: 0.5px solid var(--secondary);
        }

        .app-cart-card {
          background: rgba(255, 255, 255, 0.03);
          border: 0.5px solid var(--glass-border);
          border-radius: 4px;
          padding: 0.3rem;
          margin-top: auto;
        }

        .cart-item-row {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          margin-bottom: 0.3rem;
        }

        .item-color {
          width: 6px;
          height: 6px;
          border-radius: 1px;
          background: var(--secondary);
        }

        .item-txt {
          font-size: 0.4rem;
          color: var(--text-muted);
        }

        .checkout-btn-ui {
          background: var(--secondary);
          color: #fff;
          font-size: 0.45rem;
          font-weight: 700;
          text-align: center;
          padding: 0.15rem;
          border-radius: 3px;
          cursor: pointer;
        }

        /* Web Browser Mockup (used for Mood Diary and Hotel Menu) */
        .web-browser-mockup {
          width: 80%;
          height: 170px;
          border: 1.5px solid var(--glass-border);
          border-radius: 10px;
          background: #0d0e15;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0,0,0,0.5);
          display: flex;
          flex-direction: column;
        }

        .browser-header {
          height: 18px;
          background: rgba(255, 255, 255, 0.03);
          border-bottom: 1px solid var(--glass-border);
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 0 8px;
        }

        .browser-header .dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
        }

        .dot-r { background: #ef4444; }
        .dot-y { background: #eab308; }
        .dot-g { background: #22c55e; }

        .browser-body {
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 0.6rem;
          font-family: var(--font-body);
        }

        /* Mood Diary Mockup details */
        .mood-header-ui {
          display: flex;
          justify-content: space-between;
          font-size: 0.6rem;
          font-weight: 700;
          border-bottom: 0.5px dashed var(--glass-border);
          padding-bottom: 0.2rem;
          margin-bottom: 0.4rem;
        }

        .friend-status {
          color: var(--primary);
          font-size: 0.5rem;
        }

        .mood-chat-box {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          margin-bottom: 0.4rem;
        }

        .mood-chat-box .bubble {
          font-size: 0.45rem;
          padding: 0.2rem 0.4rem;
          border-radius: 6px;
          max-width: 70%;
        }

        .bubble.received {
          background: rgba(255,255,255,0.04);
          color: var(--text-muted);
          align-self: flex-start;
        }

        .bubble.sent {
          background: rgba(0, 242, 254, 0.15);
          border: 0.5px solid var(--primary);
          color: var(--primary);
          align-self: flex-end;
        }

        .mood-breathing-circle {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 1px solid var(--primary);
          align-self: center;
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: pulse-breathing 4s ease-in-out infinite;
        }

        .breath-inner {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--primary);
        }

        @keyframes pulse-breathing {
          0%, 100% { transform: scale(0.9); opacity: 0.6; }
          50% { transform: scale(1.3); opacity: 1; }
        }

        /* Restaurant App Details */
        .restaurant-grid-ui {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          height: 100%;
        }

        .rest-card-ui {
          background: rgba(255, 255, 255, 0.02);
          border: 0.5px solid var(--glass-border);
          border-radius: 6px;
          padding: 0.4rem;
          display: flex;
          gap: 0.5rem;
          align-items: center;
          height: 100%;
        }

        .rest-img-placeholder {
          width: 60px;
          height: 100%;
          background: linear-gradient(135deg, var(--accent), #34d399);
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.45rem;
          color: #050608;
          font-weight: 700;
        }

        .rest-details-ui {
          display: flex;
          flex-direction: column;
          text-align: left;
          gap: 0.2rem;
        }

        .rest-title-ui {
          font-size: 0.55rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .rest-pincode-ui {
          font-size: 0.45rem;
          color: var(--text-muted);
        }

        /* Info container */
        .project-info-container {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          flex: 1;
          text-align: left;
        }

        .project-category-wrapper {
          margin-bottom: 0.8rem;
        }

        .project-cat-badge {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          border: 1px solid;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .project-card-title {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 0.8rem;
          line-height: 1.3;
        }

        .project-card-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          line-height: 1.6;
          flex: 1;
        }

        .project-tags-list {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 1.5rem;
        }

        .project-tag-pill {
          font-size: 0.75rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--glass-border);
          color: var(--text-muted);
          padding: 0.2rem 0.6rem;
          border-radius: 50px;
        }

        .project-links-row {
          display: flex;
          gap: 1.5rem;
          border-top: 1px solid var(--glass-border);
          padding-top: 1.2rem;
        }

        .project-action-link, .project-github-link {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-heading);
          font-size: 0.9rem;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .project-github-link {
          color: var(--text-muted);
        }

        .project-github-link:hover {
          color: var(--text-main);
        }

        @media (max-width: 768px) {
          .project-card-title {
            font-size: 1.2rem;
          }
          .project-info-container {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
