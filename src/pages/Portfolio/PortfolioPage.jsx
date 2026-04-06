import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectCard } from '../../components/ui/index.jsx';
import '../pages.css';
import './PortfolioPage.css';

gsap.registerPlugin(ScrollTrigger);

const PortfolioPage = () => {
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
            scrollTrigger: { trigger: el, start: 'top 88%' }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const projects = [
    { title: 'Nexus FinTech', category: 'Web App / Dashboard', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' },
    { title: 'Aura Skincare', category: 'E-commerce Platform', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800' },
    { title: 'Velocity Motors', category: 'Corporate Website', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800' },
    { title: 'Apex Analytics', category: 'Data Visualization', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' },
    { title: 'Zenith Architecture', category: 'Portfolio Platform', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800' },
    { title: 'Lumiere Studios', category: 'Creative Agency', image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <div className="page-wrapper portfolio-page" ref={containerRef}>
      <section className="page-hero">
        <div className="container text-center fade-in">
          <h1>Our Portfolio</h1>
          <p>Explore some of our most impactful digital creations and success stories.</p>
        </div>
      </section>

      <section className="page-content container">
        <div className="portfolio-grid">
          {projects.map((proj, i) => (
            <div key={i} className="fade-in">
              <ProjectCard {...proj} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;
