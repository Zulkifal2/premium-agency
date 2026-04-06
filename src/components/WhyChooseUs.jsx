import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowLeft, BarChart3, Crosshair, Zap, Layers, Activity } from 'lucide-react';
import './WhyChooseUs.css';

gsap.registerPlugin(ScrollTrigger);

const ADVANTAGES = [
  {
    id: 'data',
    title: 'Data-driven decisions',
    desc: 'We don’t guess. Every strategy is built on clear telemetry, deep user analytics, and market data to ensure maximum ROI and predictable scaling.',
    icon: <BarChart3 size={32} strokeWidth={1.5} />
  },
  {
    id: 'funnel',
    title: 'Full-funnel strategy',
    desc: 'From initial touchpoint to final retention, we optimize the entire customer lifecycle. No isolated tactics, only cohesive conversion engines.',
    icon: <Crosshair size={32} strokeWidth={1.5} />
  },
  {
    id: 'performance',
    title: 'Performance focused',
    desc: 'Speed and efficiency are our core tenets. We eliminate friction, optimize load times, and craft architectures designed purely to convert.',
    icon: <Zap size={32} strokeWidth={1.5} />
  },
  {
    id: 'scalable',
    title: 'Scalable systems',
    desc: 'We build for tomorrow. Our robust infrastructure scales seamlessly as your traffic, team, and customer base grow exponentially.',
    icon: <Layers size={32} strokeWidth={1.5} />
  },
  {
    id: 'execution',
    title: 'Fast execution',
    desc: 'Agility is our weapon. We deploy updates rapidly, iterate based on real feedback, and keep you steps ahead of the competition.',
    icon: <Activity size={32} strokeWidth={1.5} />
  }
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const rightPanelRef = useRef(null);
  const listRef = useRef(null);
  const detailRef = useRef(null);
  const headingRef = useRef(null);
  const targetRef = useRef(null);     // NEW: Targets exactly where heading must land

  const [activeItem, setActiveItem] = useState(null);
  const [isDetailView, setIsDetailView] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const wrap = sectionRef.current.querySelector('.wcu-pin-wrap');
      const hTarget = targetRef.current;
      const hElem = headingRef.current;
      if (!wrap || !hTarget || !hElem) return;

      gsap.set(hElem, { clearProps: 'all' });

      const wRect = wrap.getBoundingClientRect();
      const tRect = hTarget.getBoundingClientRect();
      const hRect = hElem.getBoundingClientRect();

      const dx = tRect.left + (hRect.width * 0.85) / 2 - (wRect.left + wRect.width / 2);
      const dy = tRect.top + hRect.height / 2 - (wRect.top + wRect.height / 2);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top+=12vh',
          end: () => `+=${sectionRef.current.offsetHeight}`,
          scrub: true,
          pin: true,
          anticipatePin: 1
        }
      });

      // Animate heading entry
      tl.fromTo(hElem, 
        { opacity: 0, y: 40, x: 0, scale: 1.1 }, 
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' }
      );

      // Animate heading to target
      tl.to(hElem, { x: dx, y: dy, scale: 0.85, duration: 1.1, ease: 'power2.inOut' });

      // Reveal left content
      tl.fromTo('.wcu-p', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 'reveal');
      
      // Reveal right panel
      tl.fromTo('.wcu-right-side', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' }, 'reveal');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Optional: Refresh ScrollTrigger after fonts load (if using custom fonts like Outfit)
  useEffect(() => {
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  const handleSelect = (idx) => {
    gsap.to(listRef.current, {
      opacity: 0, y: -20, duration: 0.3, ease: 'power2.in',
      onComplete: () => {
        setActiveItem(idx);
        setIsDetailView(true);
      }
    });
  };

  const handleBack = () => {
    gsap.to(detailRef.current, {
      opacity: 0, y: 20, duration: 0.3, ease: 'power2.in',
      onComplete: () => {
        setIsDetailView(false);
        setActiveItem(null);
      }
    });
  };

  useEffect(() => {
    if (isDetailView && detailRef.current) {
      gsap.fromTo(detailRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, [isDetailView]);

  useEffect(() => {
    if (!isDetailView && listRef.current && activeItem !== null) {
      gsap.set(listRef.current, { opacity: 1, y: 0 });
      gsap.fromTo('.wcu-list-item',
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out' }
      );
    }
  }, [isDetailView, activeItem]);

  const activeData = activeItem !== null ? ADVANTAGES[activeItem] : null;

  return (
    <section className="why-choose-us" ref={sectionRef} id="why-choose-us">
      {/* 100VH Pinned Scroll Container */}
      <div className="wcu-pin-wrap">

        {/* Absolute Centered Orchestration Node */}
        <h2 className="wcu-main-heading" ref={headingRef}>What Makes Us Different</h2>

        {/* NATIVE RELATIVE DOM LAYOUT: Prevents absolutely any overlapping risk natively */}
        <div className="container wcu-content">
          <div className="wcu-layout">

            <div className="wcu-left-side">
              <div className="wcu-left-header">
                {/* Invisible Grid Node: Acts exactly as the math coordinate target for the heading above */}
                <div className="wcu-heading-target" ref={targetRef} aria-hidden="true" />
                <p className="wcu-p">We build systems that deliver consistent, measurable growth.</p>
              </div>
            </div>

            <div className="wcu-right-side" ref={rightPanelRef}>

              {!isDetailView ? (
                <ul className="wcu-right-list" ref={listRef}>
                  {ADVANTAGES.map((adv, i) => (
                    <li key={adv.id} className="wcu-list-item" onClick={() => handleSelect(i)}>
                      <span className="wcu-item-text">{adv.title}</span>
                      <ArrowRight size={22} className="wcu-item-arrow" />
                      <div className="wcu-hover-bg" />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="wcu-detail-view" ref={detailRef}>
                  <button className="wcu-back-btn" onClick={handleBack}>
                    <ArrowLeft size={16} /> Back to advantages
                  </button>
                  <div className="wcu-active-content">
                    <div className="wcu-active-icon-wrapper">
                      {activeData?.icon}
                    </div>
                    <h3>{activeData?.title}</h3>
                    <p>{activeData?.desc}</p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
