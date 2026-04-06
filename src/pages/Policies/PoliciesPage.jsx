import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../pages.css';
import './PoliciesPage.css';

gsap.registerPlugin(ScrollTrigger);

const PoliciesPage = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray('.fade-in').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 30 },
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

  return (
    <div className="page-wrapper legal-page" ref={containerRef}>
      <section className="page-hero">
        <div className="container text-center fade-in">
          <h1>Privacy Policy</h1>
          <p>Last Updated: October 2026</p>
        </div>
      </section>

      <section className="page-content container max-w-content">
        <div className="legal-content">
          <div className="fade-in">
            <h2>1. Information We Collect</h2>
            <p>We collect information to provide better services to all our users. We collect information in the following ways:</p>
            <ul>
              <li>Information you give us (like name, email address)</li>
              <li>Information we get from your use of our services (like IP address, device info)</li>
            </ul>
          </div>

          <div className="fade-in">
            <h2>2. How We Use Information</h2>
            <p>We use the information we collect from all our services to provide, maintain, protect and improve them,
            to develop new ones, and to protect Premium Agency and our users.</p>
          </div>

          <div className="fade-in">
            <h2>3. Data Security</h2>
            <p>We work hard to protect Premium Agency and our users from unauthorized access to or unauthorized
            alteration, disclosure or destruction of information we hold. In particular we encrypt many of our
            services using SSL.</p>
          </div>

          <div className="fade-in">
            <h2>4. Your Privacy Choices</h2>
            <p>You may decline to submit personal information through any of our services, in which case we may
            not be able to provide those services to you. We provide tools so that you can access and correct
            your personal information.</p>
          </div>

          <div className="fade-in">
            <h2>5. Cookies</h2>
            <p>We use cookies and similar tracking technologies to track activity on our website and hold certain
            information. You can instruct your browser to refuse all cookies or to indicate when a cookie is
            being sent.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PoliciesPage;
