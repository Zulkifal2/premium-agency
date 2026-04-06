import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ServiceCard } from '../../components/ui/index.jsx';
import '../pages.css';
import './ServicesPage.css';

gsap.registerPlugin(ScrollTrigger);

const ServicesPage = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray('.fade-in').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, scale: 0.95, y: 40 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.7,
            ease: 'back.out(1.2)',
            scrollTrigger: { trigger: el, start: 'top 88%' }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const services = [
    { icon: '💻', title: 'Web Development', description: 'Custom, high-performance web applications built with modern frontend frameworks and robust backend architectures.' },
    { icon: '🎨', title: 'UI/UX Design', description: 'Visually stunning, user-centric interfaces crafted to deliver a premium experience across all devices.' },
    { icon: '📱', title: 'Mobile Apps', description: 'Native and cross-platform mobile solutions that bring your brand seamlessly to iOS and Android.' },
    { icon: '🚀', title: 'SEO & Marketing', description: 'Strategic digital marketing and search optimization to drastically improve visibility and user acquisition.' },
    { icon: '⚙️', title: 'System Architecture', description: 'Scalable cloud infrastructures engineered for security, speed, and massive concurrent user loads.' },
    { icon: '📊', title: 'Data Analytics', description: 'Actionable insights derived from comprehensive data tracking, helping you make informed business decisions.' },
  ];

  return (
    <div className="page-wrapper services-page" ref={containerRef}>
      <section className="page-hero">
        <div className="container text-center fade-in">
          <h1>Our Services</h1>
          <p>Comprehensive digital solutions tailored for industry leaders.</p>
        </div>
      </section>

      <section className="page-content container">
        <div className="services-grid">
          {services.map((svc, i) => (
            <div key={i} className="fade-in">
              <ServiceCard {...svc} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
