import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import './FinalCTA.css';

const FinalCTA = () => {
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-content > *', {
        y: 40, opacity: 0, duration: 0.8, stagger: 0.15,
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 75%'
        }
      });
      
      // Background pulse or shift
      gsap.to('.cta-bg-shape', {
        scale: 1.1,
        rotation: 5,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, ctaRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="final-cta-section section-padding" ref={ctaRef}>
      <div className="cta-bg">
        <div className="cta-bg-shape"></div>
      </div>
      
      <div className="container">
        <div className="cta-content">
          <h2>Ready to Elevate Your Digital Presence?</h2>
          <p>Partner with us to create platforms that dominate the market and captivate your audience.</p>
          <div className="cta-actions">
            <button className="btn btn-navy cta-hero-btn">
              Start Your Project <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
