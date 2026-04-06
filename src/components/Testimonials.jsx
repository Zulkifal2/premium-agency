import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const sectionRef = useRef(null);

  const testimonials = [
    {
      quote: "They didn't just redesign our platform; they completely rearchitected how we engage with our enterprise clients. The ROI was evident within weeks.",
      author: "Marcus Vance",
      role: "CEO, Finova Financial",
      company: "Finova"
    },
    {
      quote: "The level of technical rigor and creative direction is unparalleled. They operate as true partners, pushing back when needed to ensure the final product is flawless.",
      author: "Eleanor Wright",
      role: "VP Marketing, NovaTech",
      company: "NovaTech"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testim-card', {
        y: 40, opacity: 0, duration: 0.8, stagger: 0.2,
        scrollTrigger: {
          trigger: '.testim-grid',
          start: 'top 80%'
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="testimonials-section section-padding" ref={sectionRef}>
      <div className="container">
        
        <div className="testim-header">
          <div className="section-label"><span>Client Voices</span></div>
          <h2>Don't Just Take Our Word For It.</h2>
        </div>

        <div className="testim-grid">
          {testimonials.map((t, index) => (
            <div className="testim-card" key={index}>
              <Quote className="quote-icon" size={48} />
              <p className="testim-quote">"{t.quote}"</p>
              <div className="testim-author">
                <div className="author-avatar">{t.author.charAt(0)}</div>
                <div className="author-info">
                  <h4>{t.author}</h4>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
