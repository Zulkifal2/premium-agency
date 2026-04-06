import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TeamCard } from '../../components/ui/index.jsx';
import '../pages.css';
import './AboutPage.css';

gsap.registerPlugin(ScrollTrigger);

const AboutPage = () => {
  const containerRef = useRef(null);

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
            scrollTrigger: { trigger: el, start: 'top 85%' }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const teamMembers = [
    { name: 'Sarah Jenkins', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600' },
    { name: 'David Chen', role: 'CTO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600' },
    { name: 'Emily Davis', role: 'Design Director', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600' },
  ];

  return (
    <div className="page-wrapper about-page" ref={containerRef}>
      <section className="page-hero">
        <div className="container text-center fade-in">
          <h1>About Us</h1>
          <p>We are a digital agency passionate about creating cutting-edge experiences.</p>
        </div>
      </section>

      <section className="page-content container">
        <div className="about-overview fade-in">
          <h2>Our Mission &amp; Vision</h2>
          <p>
            Our mission is to engineer the future of the web by blending brilliant design with robust technology.
            We believe in crafting premium digital experiences that elevate brands and drive measurable results.
          </p>
          <p>
            Our vision is to be the global vanguard of digital innovation, helping our partners navigate the
            complex technological landscape with elegance and supreme performance.
          </p>
        </div>

        <div className="team-section fade-in">
          <h2 className="text-center section-title">Meet The Leadership</h2>
          <div className="team-grid grid-3">
            {teamMembers.map((member, i) => (
              <TeamCard key={i} {...member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
