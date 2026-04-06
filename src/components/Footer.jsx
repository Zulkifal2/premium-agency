import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Globe, ArrowRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-dot"></span>
              <span>Agency.</span>
            </div>
            <p className="brand-desc">
              Designing digital excellence for ambitious brands worldwide. We engineer the future of the web.
            </p>
          </div>
          
          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Navigation</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/portfolio">Our Work</Link></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/terms">Terms of Service</Link></li>
                <li><Link to="/policies">Privacy Policy</Link></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4>Connect</h4>
              <ul className="social-links">
                <li><a href="#"><Globe size={18} /> Global Base</a></li>
                <li><Link to="/contact"><Mail size={18} /> Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} Agency. All rights reserved.
          </div>
          <div className="footer-legal">
            <Link to="/policies">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
