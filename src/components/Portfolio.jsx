import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Portfolio.css';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  { id: 0, title: 'Aura Fintech', company: 'FinanceCore Ltd.', tags: ['SEO', 'Web Platform', 'Strategy'], result: '+240% Conversion Increase', color: '#f97316', glowColor: 'rgba(249,115,22,0.28)', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200' },
  { id: 1, title: 'Lumina Commerce', company: 'Lumina Group', tags: ['E-commerce', 'UX Design', 'Branding'], result: '+180% Revenue Growth', color: '#8b5cf6', glowColor: 'rgba(139,92,246,0.28)', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200' },
  { id: 2, title: 'Nexia Systems', company: 'Nexia Global', tags: ['SaaS', 'Dashboard', 'Analytics'], result: '+310% User Retention', color: '#06b6d4', glowColor: 'rgba(6,182,212,0.28)', image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=1200' },
  { id: 3, title: 'Zenith AI', company: 'Zenith Corp', tags: ['Machine Learning', 'API'], result: '99.9% Accuracy', color: '#ec4899', glowColor: 'rgba(236,72,153,0.28)', image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200' },
  { id: 4, title: 'Orbit Logistics', company: 'Orbit Shipping', tags: ['Supply Chain', 'Mobile App'], result: '-30% Delivery Time', color: '#10b981', glowColor: 'rgba(16,185,129,0.28)', image: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c50a63?auto=format&fit=crop&q=80&w=1200' },
  { id: 5, title: 'Quantum Health', company: 'Quantum Med', tags: ['Healthcare', 'Portal'], result: '+150% Patient Engagement', color: '#3b82f6', glowColor: 'rgba(59,130,246,0.28)', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200' },
  { id: 6, title: 'Nova Studios', company: 'Nova Entertainment', tags: ['Video Streaming', 'UI/UX'], result: '+400% Watch Time', color: '#eab308', glowColor: 'rgba(234,179,8,0.28)', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1200' },
  { id: 7, title: 'Pulse Dynamics', company: 'Pulse Fitness', tags: ['Wearables', 'IoT'], result: '+200k Active Users', color: '#ef4444', glowColor: 'rgba(239,68,68,0.28)', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=1200' },
  { id: 8, title: 'Echo Media', company: 'Echo Publishing', tags: ['Content CMS', 'Migration'], result: '10x Page Speed', color: '#8b5cf6', glowColor: 'rgba(139,92,246,0.28)', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1200' },
  { id: 9, title: 'Vanguard Tech', company: 'Vanguard Sec', tags: ['Cybersecurity', 'Dashboard'], result: '0 Breaches', color: '#14b8a6', glowColor: 'rgba(20,184,166,0.28)', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200' },
  { id: 10, title: 'Vertex Solutions', company: 'Vertex Eng', tags: ['B2B Portal', 'ERP'], result: '+45% Efficiency', color: '#f59e0b', glowColor: 'rgba(245,158,11,0.28)', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200' },
  { id: 11, title: 'Stellar Reach', company: 'Stellar Marketing', tags: ['AdTech', 'Data Vis'], result: '+3x ROAS', color: '#6366f1', glowColor: 'rgba(99,102,241,0.28)', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200' },
  { id: 12, title: 'Horizon Group', company: 'Horizon Real Estate', tags: ['Web App', 'AR'], result: '+120% Leads', color: '#0ea5e9', glowColor: 'rgba(14,165,233,0.28)', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200' },
];

const WORDS = ["Don't", 'take', 'our', 'word.', 'See', 'for', 'yourself.'];

/* ─── Component ─────────────────────────────────────── */
export default function Portfolio() {
  const sectionRef = useRef(null);
  const introRef   = useRef(null);
  const stageRef   = useRef(null);
  const orbRef     = useRef(null);
  const headingRef = useRef(null);
  const guideRef   = useRef(null);

  const [visibleSlides, setVisibleSlides] = useState([0, 1, 2]);
  const [activeIdx,    setActiveIdx]    = useState(0);
  const activeIdxRef      = useRef(0);
  const lastProgressRef   = useRef(0);
  const scrollPosAtClick  = useRef(0);
  const [orbDone,      setOrbDone]      = useState(false);
  const [guideVisible, setGuideVisible] = useState(true);

  /* ───────────────────────────────────────────────────
     EFFECT 1 — body background scrub
  ─────────────────────────────────────────────────── */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const tw = gsap.to(document.body, {
      backgroundColor: '#060c1a',
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end:   'top top',
        scrub: true,
      },
    });
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
      gsap.set(document.body, { clearProps: 'backgroundColor' });
    };
  }, []);

  /* ───────────────────────────────────────────────────
     EFFECT 2 — Cinematic Intro Sequence & Scroll Lock
  ─────────────────────────────────────────────────── */
  useEffect(() => {
    const intro   = introRef.current;
    const orb     = orbRef.current;
    const stage   = stageRef.current;
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!intro || !orb || !stage || !section) return;

    // Hard initial state
    const wordEls = Array.from(intro.querySelectorAll('.pf-word'));
    gsap.set(wordEls, { opacity: 0, y: 60, scale: 1, x: 0, rotation: 0 });
    gsap.set(orb,     { opacity: 0, scale: 0, y: 0, scaleX: 1, scaleY: 1 });
    gsap.set(stage,   { opacity: 0, visibility: 'hidden' });
    if (heading) gsap.set(heading, { opacity: 0, x: 40 });
    gsap.set('.pf-slide', { opacity: 0, scale: 1, xPercent: 100 });
    gsap.set('#pf-slide-0', { opacity: 1, scale: 1, xPercent: 0 });

    const col = { fill: '#dde3ea', glow: 'rgba(221,227,234,0.08)' };
    const paintOrb = () => {
      orb.style.background = col.fill;
      orb.style.boxShadow  = `0 0 50px 18px ${col.fill}, 0 0 130px 45px ${col.glow}`;
    };
    paintOrb();

    // Canvas Hex Generator
    let hexCanvas = null;
    let hexTween  = null;

    function drawHexGrid(ctx, W, H, strokeColor) {
      const r    = 36;
      const hexW = Math.sqrt(3) * r;
      const rowH = 1.5 * r;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth   = 1;
      ctx.clearRect(0, 0, W, H);
      for (let row = -1; row < H / rowH + 2; row++) {
        for (let col = -1; col < W / hexW + 2; col++) {
          const cx = col * hexW + (row % 2 !== 0 ? hexW / 2 : 0);
          const cy = row * rowH;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a  = (Math.PI / 3) * i + Math.PI / 6;
            const px = cx + r * Math.cos(a);
            const py = cy + r * Math.sin(a);
            i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
    }

    function buildHexCanvas() {
      const W = window.innerWidth;
      const H = window.innerHeight * 6.5; 
      hexCanvas = document.createElement('canvas');
      hexCanvas.className = 'pf-hex-bg';
      hexCanvas.width  = W;
      hexCanvas.height = H;
      intro.appendChild(hexCanvas);
      drawHexGrid(hexCanvas.getContext('2d'), W, H, 'rgba(249,115,22,0.18)');
      gsap.set(hexCanvas, { y: 0, opacity: 0 });
    }

    function launchHexUpward(dur) {
      hexTween = gsap.to(hexCanvas, {
        y: -window.innerHeight * 5.5,
        opacity: 1,
        duration: dur,
        ease: 'power4.in',
      });
    }

    function burstAndRemoveHex() {
      if (!hexCanvas) return;
      hexTween?.kill();
      drawHexGrid(hexCanvas.getContext('2d'), hexCanvas.width, hexCanvas.height, `${PROJECTS[0].color}55`);
      gsap.to(hexCanvas, { opacity: 0, duration: 0.4, onComplete: () => hexCanvas?.remove() });
    }

    const FALL_DUR = 2.7;
    const FALL_Y   = (window.innerHeight - 220) * 2;

    let animationStarted = false;
    let tl = null;

    function lockAndAnimate() {
      if (animationStarted) return;
      animationStarted = true;

      // Anti-flicker: Set background & overflow instantly
      document.body.style.backgroundColor = '#060c1a';
      document.body.style.overflow = 'hidden';
      // Reserve scrollbar space to prevent layout shifting
      document.documentElement.style.scrollbarGutter = 'stable';
      
      window.scrollTo({ top: section.offsetTop, behavior: 'instant' });

      // Build cinematic timeline
      intro.style.position = 'fixed';
      intro.style.inset    = '0';
      intro.style.zIndex   = '9999';

      tl = gsap.timeline({
        onComplete() {
          document.body.style.overflow = '';
          intro.style.position = 'absolute';
          // Fix 2: Delay intro removal to prevent visual snap
          gsap.delayedCall(0.2, () => {
            intro.style.display = 'none';
          });
          // Fix 4: Delay logic activation to prevent ScrollTrigger clashing
          gsap.delayedCall(0.3, () => setOrbDone(true));
        },
      });

      // 1 — Word reveal
      tl.to(wordEls, { opacity: 1, y: 0, stagger: 0.18, duration: 0.7 })
        .to(wordEls, { opacity: 1, duration: 0.7 });

      // 2 — Mash
      tl.addLabel('mash')
        .to(wordEls, {
          x: () => gsap.utils.random(-24, 24),
          y: () => gsap.utils.random(-24, 24),
          scale: 0.35, opacity: 0.5, rotation: () => gsap.utils.random(-12, 12),
          stagger: 0.04, duration: 0.42, ease: 'power2.in',
        }, 'mash')
        .to('.pf-intro-core', { scale: 0.08, duration: 0.42, ease: 'power2.in' }, 'mash');

      // 3 — Orb pop
      tl.to(wordEls, { opacity: 0, scale: 0.06, duration: 0.2 }, '-=0.04')
        .call(buildHexCanvas)
        .to(orb, { opacity: 1, scale: 1, duration: 0.38, ease: 'back.out(1.8)' }, '-=0.15');

      // 4 — The Long Fall
      tl.addLabel('fall')
        .to(orb, {
          y: FALL_Y, scaleX: 1.28, scaleY: 0.65, rotation: 10,
          duration: FALL_DUR, ease: 'power4.in',
          onStart: () => launchHexUpward(FALL_DUR),
        }, 'fall')
        .to(col, {
          fill: PROJECTS[0].color, glow: PROJECTS[0].glowColor,
          duration: FALL_DUR, onUpdate: paintOrb,
        }, 'fall')
        .to(orb, { scaleX: 1.9, scaleY: 0.36, duration: 0.09, ease: 'none' })
        .to(orb, { scaleX: 1,   scaleY: 1,    duration: 0.12, ease: 'sine.out' });

      // Fix 3: ORB BECOMES THE SLIDER (NO DISCONNECT)
      tl.add(() => {
        window.scrollTo({ top: section.offsetTop, behavior: 'instant' }); 
        burstAndRemoveHex(); 
        stage.style.visibility = 'visible';
      });

      tl.to(orb, {
        scale: 42,
        duration: 0.65,
        ease: 'power3.in',
        onUpdate: () => {
          orb.style.borderRadius = '24px'; // morph into screen surface
        }
      })
      .to(stage, {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.35')
      .to('#pf-slide-0', {
        opacity: 1,
        scale: 1,
        duration: 0.7,
        ease: 'power3.out'
      }, '-=0.25')
      .to(orb, {
        opacity: 0,
        duration: 0.3
      }, '-=0.45')
      .to(intro, {
        opacity: 0,
        duration: 0.25,
        pointerEvents: 'none'
      }, '-=0.3');
    }

    // Scroll Interceptors
    const onWheel = (e) => {
      if (animationStarted) return;
      const rect = section.getBoundingClientRect();
      const goingDown = e.deltaY > 0;
      const goingUp   = e.deltaY < 0;

      // Lock when section reaches viewport
      if (goingDown && rect.top <= 40 && rect.top >= -80) {
        e.preventDefault();
        lockAndAnimate();
      } else if (goingUp && rect.bottom >= window.innerHeight - 40 && rect.bottom <= window.innerHeight + 80) {
        e.preventDefault();
        lockAndAnimate();
      }
    };

    let touchY = 0;
    const onTS = (e) => { touchY = e.touches[0].clientY; };
    const onTM = (e) => {
      if (animationStarted) return;
      const rect = section.getBoundingClientRect();
      const delta = touchY - e.touches[0].clientY;
      if (delta > 5 && rect.top <= 40 && rect.top >= -80) {
        e.preventDefault();
        lockAndAnimate();
      } else if (delta < -5 && rect.bottom >= window.innerHeight - 40 && rect.bottom <= window.innerHeight + 80) {
        e.preventDefault();
        lockAndAnimate();
      }
    };

    window.addEventListener('wheel',      onWheel, { passive: false });
    window.addEventListener('touchstart', onTS,    { passive: true });
    window.addEventListener('touchmove',  onTM,    { passive: false });

    return () => {
      tl?.kill();
      hexTween?.kill();
      window.removeEventListener('wheel',      onWheel);
      window.removeEventListener('touchstart', onTS);
      window.removeEventListener('touchmove',  onTM);
      document.body.style.overflow = '';
      document.documentElement.style.scrollbarGutter = '';
    };
  }, []);

  const showSlide = useCallback((idx, dir = 1) => {
    const el = document.getElementById(`pf-slide-${idx}`);
    if (!el) return;

    const startX = dir === 1 ? -150 : 150;
    const exitX  = dir === 1 ?  150 : -150;

    // CRITICAL: Clear any stale GSAP transform on the incoming element
    // so it never starts from a cached wrong position
    gsap.set(el, { xPercent: startX, opacity: 0, scale: 0.95, zIndex: 3 });

    const tl = gsap.timeline();

    // 1) OLD SLIDES SWIPE OFF FIRST
    visibleSlides.forEach((i) => {
      if (i === idx) return;
      const other = document.getElementById(`pf-slide-${i}`);
      if (!other) return;
      tl.to(other, {
        opacity: 0,
        scale: 0.95,
        xPercent: exitX,
        duration: 0.45,
        ease: 'power3.in',
        zIndex: 1
      }, 0);
    });

    // 2) NEW SLIDE SWIPES IN SEPARATELY after a short gap
    tl.to(el, {
      opacity: 1,
      scale: 1,
      xPercent: 0,
      duration: 0.65,
      ease: 'power3.out'
    }, 0.3);

  }, [visibleSlides]);

  useEffect(() => {
    if (!orbDone) return;

    // Guide Arrow Animation
    if (guideRef.current) {
      gsap.to(guideRef.current, {
        y: 10,
        repeat: -1,
        yoyo: true,
        duration: 0.8,
        ease: 'sine.inOut'
      });
    }

    const lastIdxRef = { current: 0 };
    const pin = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: '+=230%',
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate(self) {
        const p = self.progress;

        // Interactive Deck Parting at the very end of scroll
        let splitProgress = 0;
        if (p > 0.85) {
          splitProgress = gsap.utils.normalize(0.85, 1, p);
        }
        const cardsLeft = document.querySelectorAll('.pf-cards .pf-card:nth-child(-n+5)');
        const cardsRight = document.querySelectorAll('.pf-cards .pf-card:nth-child(n+6)');
        if (cardsLeft.length > 0) gsap.set(cardsLeft, { x: -splitProgress * window.innerWidth });
        if (cardsRight.length > 0) gsap.set(cardsRight, { x: splitProgress * window.innerWidth });

        const next = p < 0.40 ? 0 : p < 0.72 ? 1 : 2;

        // Reset if user scrolls significantly while a dock card is active
        if (activeIdxRef.current > 2 && Math.abs(p - scrollPosAtClick.current) > 0.02) {
          const oldIdx = activeIdxRef.current;
          activeIdxRef.current = next;
          setActiveIdx(next);
          
          setVisibleSlides((prev) => {
            if (prev.includes(next)) return prev;
            return [...prev, next];
          });
          
          setTimeout(() => showSlide(next, next > oldIdx ? 1 : -1), 30);
          
          setTimeout(() => {
            setVisibleSlides((prev) => {
              if (prev.length <= 3) return prev;
              const filtered = prev.filter((i) => i !== oldIdx);
              return filtered.slice(-3);
            });
          }, 700);
        }

        if (next !== lastIdxRef.current && activeIdxRef.current <= 2) { 
          const dir = next > lastIdxRef.current ? 1 : -1;
          
          setVisibleSlides((prev) => {
            if (prev.includes(next)) return prev;
            return [...prev, next];
          });
          
          setTimeout(() => {
            showSlide(next, dir);
          }, 30);
          
          const oldIdx = lastIdxRef.current;
          setTimeout(() => {
            setVisibleSlides((prev) => {
              if (prev.length <= 3) return prev;
              const filtered = prev.filter((i) => i !== oldIdx);
              return filtered.slice(-3);
            });
          }, 700);

          lastIdxRef.current = next;
          activeIdxRef.current = next;
          setActiveIdx(next);
          setGuideVisible(false);
        }

        lastProgressRef.current = p;
      },
    });
    return () => pin.kill();
  }, [orbDone, showSlide]);

  const handleCardClick = (idx) => {
    if (idx === activeIdxRef.current) {
      // Toggle off if clicking same active card
      const scrollBack = activeIdxRef.current <= 2 ? activeIdxRef.current : 0;
      activeIdxRef.current = scrollBack;
      setActiveIdx(scrollBack);
      setVisibleSlides([0, 1, 2]);
      setTimeout(() => showSlide(scrollBack, 1), 30);
      return;
    }

    // Capture current scroll progress
    scrollPosAtClick.current = lastProgressRef.current;

    // Capture old index
    const oldActiveIdx = activeIdxRef.current;
    const dir = idx > oldActiveIdx ? 1 : -1;

    // Add 4th slide
    setVisibleSlides((prev) => {
      if (prev.includes(idx)) return prev;
      return [...prev, idx];
    });

    // Animate
    setTimeout(() => {
      showSlide(idx, dir);
    }, 30);

    // Remove old slide
    setTimeout(() => {
      setVisibleSlides((prev) => {
        if (prev.length <= 3) return prev;
        const filtered = prev.filter((i) => i !== oldActiveIdx);
        return filtered.slice(-3);
      });
    }, 700);

    activeIdxRef.current = idx;
    setActiveIdx(idx);
    setGuideVisible(false);
  };

  const active = PROJECTS[activeIdx];

  return (
    <section 
      id="portfolio" 
      className="pf-section" 
      ref={sectionRef} 
      style={{ '--ac': active.color, '--ag': active.glowColor }}
    >
      {/* Intro Overlay */}
      <div className="pf-intro" ref={introRef}>
        <div className="pf-intro-core">
          <div className="pf-intro-text">
            {WORDS.map((w, i) => (
              <span key={i} className="pf-word">{w}</span>
            ))}
          </div>
          <div className="pf-orb" ref={orbRef} />
        </div>
      </div>

      {/* Main Slider Stage */}
      <div className="pf-stage" ref={stageRef}>
        <div className="pf-header" ref={headingRef}>Selected Projects</div>
        
        <div className="pf-glow" />
        
        <div className="pf-slides">
          {visibleSlides.map((id) => {
            const p = PROJECTS[id];
            if (!p) return null;
            return (
            <div 
              key={p.id} 
              id={`pf-slide-${p.id}`} 
              className={`pf-slide${p.id === activeIdx ? ' is-active' : ''}`}
              style={{ background: `linear-gradient(135deg, rgba(16,24,39,0.95), ${p.color}35)` }}
            >
              {/* Left Column: Image */}
              <div className="pf-visual">
                <img src={p.image} alt={p.title} loading="lazy" />
                <div className="pf-visual-overlay" style={{ background: `linear-gradient(to top, ${p.color}55, transparent 60%)` }} />
              </div>
              
              {/* Right Column: Details */}
              <div className="pf-info">
                <p className="pf-eyebrow">For <strong>{p.company}</strong></p>
                <h2 className="pf-title">{p.title}</h2>
                <div className="pf-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="pf-tag" style={{ borderColor: `${p.color}88`, color: p.color }}>{t}</span>
                  ))}
                </div>
                <div className="pf-result" style={{ borderColor: `${p.color}40`, background: `${p.color}08` }}>
                  <span className="pf-result-label">Impact</span>
                  <span className="pf-result-value" style={{ color: p.color }}>{p.result}</span>
                </div>
                <button className="pf-cta" style={{ background: p.color }}>
                  View Case Study <span>→</span>
                </button>
              </div>
            </div>
            );
          })}
        </div>

        {/* Bottom Center Deck: Overlapping Horizontal Cards */}
        <div className="pf-cards">
          {PROJECTS.slice(3).map((p, i) => {
            const absoluteIdx = i + 3;
            return (
            <div 
              key={p.id} 
              className={`pf-card${absoluteIdx === activeIdx ? ' is-active' : ''}`} 
              onClick={() => handleCardClick(absoluteIdx)} 
              role="button" 
              style={{ background: p.color }}
            >
              <div className="pf-card-edge">
                <span>{p.title}</span>
              </div>
              <div className="pf-card-face">
                <span className="pf-card-name">{p.company}</span>
              </div>
            </div>
            );
          })}
        </div>

        {/* Scroll Guide */}
        <div ref={guideRef} className="pf-guide" style={{ opacity: guideVisible ? 1 : 0 }}>
          <span>View Projects</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="4" x2="12" y2="20" />
            <polyline points="6 14 12 20 18 14" />
          </svg>
        </div>
      </div>
    </section>
  );
}
