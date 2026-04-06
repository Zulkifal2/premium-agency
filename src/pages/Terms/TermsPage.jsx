import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../pages.css';
import './TermsPage.css';

gsap.registerPlugin(ScrollTrigger);

const TermsPage = () => {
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
          <h1>Terms of Service</h1>
          <p>Last Updated: October 2026</p>
        </div>
      </section>

      <section className="page-content container max-w-content">
        <div className="legal-content">
          <div className="fade-in">
            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using this website, you accept and agree to be bound by the terms and
            provision of this agreement. In addition, when using these particular services, you shall be
            subject to any posted guidelines or rules applicable to such services.</p>
          </div>

          <div className="fade-in">
            <h2>2. Provision of Services</h2>
            <p>We are constantly innovating in order to provide the best possible experience for our users.
            You acknowledge and agree that the form and nature of the services which we provide may change
            from time to time without prior notice to you.</p>
          </div>

          <div className="fade-in">
            <h2>3. User Conduct</h2>
            <p>You agree to use the services only for purposes that are permitted by (a) the Terms and
            (b) any applicable law, regulation or generally accepted practices or guidelines in the relevant
            jurisdictions.</p>
          </div>

          <div className="fade-in">
            <h2>4. Intellectual Property</h2>
            <p>All content included on this site, such as text, graphics, logos, button icons, images, and
            software, is the property of Premium Agency or its content suppliers and protected by
            international copyright laws.</p>
          </div>

          <div className="fade-in">
            <h2>5. Limitation of Liability</h2>
            <p>In no event shall Premium Agency, nor its directors, employees, partners, agents, suppliers,
            or affiliates, be liable for any indirect, incidental, special, consequential or punitive
            damages, including without limitation, loss of profits, data, use, goodwill, or other
            intangible losses.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;
