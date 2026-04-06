import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../../components/ui/index.jsx';
import '../pages.css';
import './ContactPage.css';

gsap.registerPlugin(ScrollTrigger);

const ContactPage = () => {
  const containerRef = useRef(null);
  const [formStatus, setFormStatus] = useState('idle');

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray('.fade-in').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('sent'), 1500);
  };

  return (
    <div className="page-wrapper contact-page" ref={containerRef}>
      <section className="page-hero">
        <div className="container text-center fade-in">
          <h1>Get In Touch</h1>
          <p>Ready to start your next project? Drop us a line.</p>
        </div>
      </section>

      <section className="page-content container">
        <div className="contact-container fade-in">
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p>Fill out the form and our team will get back to you within 24 hours.</p>
            <div className="info-item"><strong>Email:</strong> hello@premiumagency.com</div>
            <div className="info-item"><strong>Phone:</strong> +1 (555) 123-4567</div>
            <div className="info-item"><strong>Office:</strong> 123 Digital Ave, Innovation District, SF 94103</div>
            <div className="map-placeholder">
              <div className="map-box">
                <span>📍 San Francisco, CA</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input id="contact-name" type="text" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input id="contact-email" type="email" placeholder="john@example.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" rows="5" placeholder="How can we help you?" required></textarea>
              </div>
              <Button
                type="submit"
                className={`submit-btn ${formStatus === 'sent' ? 'success' : ''}`}
                disabled={formStatus === 'sending'}
              >
                {formStatus === 'idle' && 'Send Message'}
                {formStatus === 'sending' && 'Sending…'}
                {formStatus === 'sent' && '✓ Message Sent!'}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
