import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background subtle zoom
      gsap.fromTo('.hero-bg-glow', 
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2, ease: 'power2.out' }
      );

      // Stagger text elements
      gsap.fromTo('.hero-anim', 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          stagger: 0.15, 
          ease: 'power3.out',
          delay: 0.5 
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" ref={heroRef} id="home">
      {/* Layered Orange Environment Background */}
      <div className="hero-bg">
        <div className="hero-bg-glow glow-1"></div>
        <div className="hero-bg-glow glow-2"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="container hero-container" ref={textRef}>
        <div className="hero-content">
          <div className="hero-eyebrow hero-anim">
            <span className="dot"></span> Premier Digital Agency
          </div>
          
          <h1 className="hero-title hero-anim">
            Designing <span>Digital</span><br />
            Excellence.
          </h1>
          
          <p className="hero-subtitle hero-anim">
            We build premium digital experiences that elevate brands, 
            engage customers, and drive measurable business growth through 
            strategic art direction and technical mastery.
          </p>
          
          <div className="hero-actions hero-anim">
            <button className="btn btn-navy">
              Start a Project <ArrowRight size={18} />
            </button>
            <button className="btn btn-secondary">
              View Our Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
