import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const headerRef = useRef(null);

  /* ── 1. Existing entry animation — UNTOUCHED ──────── */
  useEffect(() => {
    gsap.fromTo(headerRef.current, 
      { y: -100, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        ease: 'power3.out', 
        delay: 0.2,
        onComplete: () => {
          // Clear GSAP transforms so they don't fight with our manual inline styles or classes
          gsap.set(headerRef.current, { clearProps: "y" });
        }
      }
    );
  }, []);

  /* ── 2. Behavior: idle‑dim (desktop) + scroll‑hide (mobile) ── */
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const MOBILE_BP = 900;
    const isMobile  = () => window.innerWidth <= MOBILE_BP;

    /* ── Desktop: idle / hover opacity via GSAP (bypasses inline style conflict) ── */
    let idleTimer = null;

    const goIdle = () => {
      if (isMobile()) return;
      gsap.to(header, { opacity: 0.28, duration: 0.5, ease: 'power1.out', overwrite: true });
    };

    const goActive = () => {
      if (isMobile()) return;
      gsap.to(header, { opacity: 1, duration: 0.3, ease: 'power2.out', overwrite: true });
    };

    const resetIdleTimer = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(goIdle, 2000);
    };

    const onMouseEnter = () => {
      if (isMobile()) return;
      clearTimeout(idleTimer);
      header.classList.remove('is-idle-shadow');
      header.classList.add('is-hovered');
      goActive();
    };

    const onMouseLeave = () => {
      if (isMobile()) return;
      header.classList.remove('is-hovered');
      header.classList.add('is-idle-shadow');
      resetIdleTimer();
    };

    header.addEventListener('mouseenter', onMouseEnter);
    header.addEventListener('mouseleave', onMouseLeave);

    // Start idle countdown once entry animation is done (1s anim + 0.2s delay + buffer)
    const initDelay = setTimeout(() => {
      if (!isMobile()) {
        header.classList.add('is-idle-shadow');
        resetIdleTimer();
      }
    }, 1500);

    /* ── Mobile: instant-show on scroll-up, smooth hide on scroll-down ── */
    let lastScrollY = window.scrollY;
    let ticking     = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (isMobile()) {
            const current = window.scrollY;

            if (current > lastScrollY && current > 80) {
              // Scroll DOWN → smooth hide
              header.style.transition = 'transform 0.35s ease';
              header.style.transform  = 'translateY(-110%)';
            } else {
              // Scroll UP → instant show (no transition)
              header.style.transition = 'none';
              header.style.transform  = 'translateY(0)';
            }

            lastScrollY = current;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearTimeout(idleTimer);
      clearTimeout(initDelay);
      header.removeEventListener('mouseenter', onMouseEnter);
      header.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  /* ── JSX — completely unchanged ──────────────────── */
  return (
    <div className="header-wrapper">
      <header className="premium-header" ref={headerRef}>
        <div className="header-logo">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'inherit', textDecoration: 'none' }}>
            <span className="logo-dot"></span>
            <span>Agency.</span>
          </Link>
        </div>

        <nav className="header-nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/portfolio">Portfolio</NavLink>
          <NavLink to="/blog">Blog</NavLink>
        </nav>

        <div className="header-cta">
          <Link to="/contact">
            <button className="btn btn-primary btn-sm">Let's Talk</button>
          </Link>
        </div>
      </header>
    </div>
  );
};

export default Header;
