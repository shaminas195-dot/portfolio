import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    
    // Simulate API request
    setTimeout(() => {
      // Save to localStorage for demo persistence
      const currentMessages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
      currentMessages.push({
        ...formData,
        date: new Date().toISOString()
      });
      localStorage.setItem('portfolio_messages', JSON.stringify(currentMessages));

      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Auto reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <h2 className="section-title" id="contact-section-heading">Get in Touch</h2>

        <div className="contact-grid">
          {/* Info Card */}
          <div className="contact-info glass-card">
            <h3 className="contact-subtitle" id="contact-info-subtitle">Contact Details</h3>
            <p className="contact-desc">
              Have a project in mind, an internship opportunity, or want to discuss IoT and UI/UX solutions? Feel free to reach out!
            </p>

            <div className="contact-details-list">
              <div className="contact-item" id="contact-detail-email">
                <div className="contact-icon-wrapper mail">
                  <Mail size={18} />
                </div>
                <div className="contact-text">
                  <span className="label">Email Me</span>
                  <a href="mailto:shaminas195@gmail.com" className="value">shaminas195@gmail.com</a>
                </div>
              </div>

              <div className="contact-item" id="contact-detail-phone">
                <div className="contact-icon-wrapper phone">
                  <Phone size={18} />
                </div>
                <div className="contact-text">
                  <span className="label">Call Me</span>
                  <a href="tel:+916380613051" className="value">+91 6380613051</a>
                </div>
              </div>

              <div className="contact-item" id="contact-detail-location">
                <div className="contact-icon-wrapper location">
                  <MapPin size={18} />
                </div>
                <div className="contact-text">
                  <span className="label">Location</span>
                  <span className="value">Chennai, Tamil Nadu, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="contact-form-container glass-card">
            {submitted ? (
              <div className="success-message" id="contact-success-box">
                <CheckCircle size={48} className="success-icon" />
                <h3 className="success-title">Message Sent!</h3>
                <p className="success-desc">
                  Thank you for reaching out, Shamina will get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" id="portfolio-contact-form">
                <h3 className="contact-subtitle" id="contact-form-subtitle">Send a Message</h3>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">Name *</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">Email *</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Your email address"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject" className="form-label">Subject</label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Subject of discussion"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Describe your message here..."
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary submit-btn" 
                  disabled={loading}
                  id="contact-submit-btn"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                  {!loading && <Send size={16} />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background-color: #0d0e15;
          position: relative;
          padding-bottom: 8rem;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 2.5rem;
          margin-top: 2rem;
        }

        .contact-desc {
          color: var(--text-muted);
          font-size: 1rem;
          line-height: 1.6;
          margin-bottom: 2rem;
          text-align: left;
        }

        .contact-details-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-item {
          display: flex;
          gap: 1rem;
          align-items: center;
          text-align: left;
        }

        .contact-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 10px;
          flex-shrink: 0;
        }

        .contact-icon-wrapper.mail {
          background: rgba(0, 242, 254, 0.1);
          color: var(--primary);
        }

        .contact-icon-wrapper.phone {
          background: rgba(219, 70, 239, 0.1);
          color: var(--secondary);
        }

        .contact-icon-wrapper.location {
          background: rgba(16, 185, 129, 0.1);
          color: var(--accent);
        }

        .contact-text {
          display: flex;
          flex-direction: column;
        }

        .contact-text .label {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .contact-text .value {
          font-size: 1.05rem;
          color: var(--text-main);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .contact-text a.value:hover {
          color: var(--primary);
        }

        /* Form styling */
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .submit-btn {
          width: 100%;
          justify-content: center;
          margin-top: 1rem;
        }

        /* Success Message styling */
        .success-message {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 350px;
          text-align: center;
        }

        .success-icon {
          color: var(--accent);
          margin-bottom: 1.5rem;
          animation: scale-up 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .success-title {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 0.5rem;
        }

        .success-desc {
          color: var(--text-muted);
          max-width: 320px;
          font-size: 0.95rem;
          line-height: 1.5;
        }

        @keyframes scale-up {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 576px) {
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </section>
  );
}
