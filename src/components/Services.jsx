import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, BarChart3, SearchCheck, CheckCircle2 } from 'lucide-react';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

// --- High-Performance Binary Particle Engine ---
const BinaryStorm = ({ progress, isActive }) => {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const requestRef = useRef();

  class Particle {
    constructor(w, h) {
      this.reset(w, h);
    }
    reset(w, h) {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.size = Math.random() * 20 + 10;
      this.char = Math.random() > 0.5 ? '1' : '0';
      this.speedX = (Math.random() - 0.5) * 15;
      this.speedY = (Math.random() - 0.5) * 15;
      this.depth = Math.random(); // 0 (far) to 1 (near)
      this.opacity = 0;
      this.targetX = w / 2 + (Math.random() - 0.5) * 250;
      this.targetY = h / 2 + (Math.random() - 0.5) * 500;
    }
    update(w, h, p) {
      // P is 0 -> 1 progress
      // As P increases, particles move from random to target (center of phone)
      if (p < 0.1) {
        this.opacity = p * 10 * (0.1 + this.depth * 0.4);
      } else if (p > 0.9) {
        this.opacity = (1 - p) * 10;
      } else {
        this.opacity = 0.1 + this.depth * 0.4;
      }

      // Parallax storm effect: particles fly from left to right + circular vortex
      const stormX = (w * 0.2) + (p * w * 0.6) + (Math.sin(p * 10 + this.depth * 10) * 100);
      const stormY = (h * 0.5) + (Math.cos(p * 8 + this.depth * 5) * 200);

      // Interpolate position based on progress
      // 0.0 -> 0.3: Random scatter
      // 0.3 -> 0.7: Digital Storm Flow
      // 0.7 -> 1.0: Settle into phone
      if (p < 0.3) {
        this.x += this.speedX;
        this.y += this.speedY;
      } else if (p < 0.8) {
        this.x += (stormX - this.x) * 0.1;
        this.y += (stormY - this.y) * 0.1;
      } else {
        this.x += (this.targetX - this.x) * 0.2;
        this.y += (this.targetY - this.y) * 0.2;
      }
    }
    draw(ctx) {
      ctx.font = `${this.size}px monospace`;
      ctx.fillStyle = `rgba(255, 106, 0, ${this.opacity})`;
      ctx.shadowBlur = this.depth * 10;
      ctx.shadowColor = "#ff6a00";
      ctx.fillText(this.char, this.x, this.y);
    }
  }

  const animate = (time) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    if (progress > 0.05 && progress < 0.95) {
      if (particles.current.length === 0) {
        for (let i = 0; i < 120; i++) particles.current.push(new Particle(w, h));
      }
      particles.current.forEach(p => {
        p.update(w, h, progress);
        p.draw(ctx);
      });
    }

    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [progress]);

  return <canvas ref={canvasRef} className="binary-storm-canvas" style={{ opacity: isActive ? 1 : 0 }} />;
};

const Services = () => {
  const sectionRef = useRef(null);
  const morphBoxRef = useRef(null);
  const [particleProgress, setParticleProgress] = React.useState(0);
  const [isStormActive, setIsStormActive] = React.useState(false);

  // Stage 2 Interactivity
  const [selectedService, setSelectedService] = React.useState(null);
  const [isFlooding, setIsFlooding] = React.useState(false);

  const servicesData = {
    app: { title: "App Development", desc: "Crafting native and cross-platform mobile ecosystems with flawless performance.", accent: "#ff6a00" },
    automation: { title: "Automation", desc: "Architecting intelligent systems that handle high-volume workflows without human intervention.", accent: "#4f46e5" },
    apis: { title: "APIs", desc: "Building secure, scalable, and lightning-fast endpoints for global data exchange.", accent: "#60a5fa" },
    custom: { title: "Custom Systems", desc: "Developing tailor-made internal software to solve your unique business challenges.", accent: "#ff6a00" }
  };

  // Stage 3 Interactivity
  const [selectedPlatform, setSelectedPlatform] = React.useState(null);

  const marketingStats = {
    fb: { label: "Facebook", growth: "84%", roi: "+28%", conv: "3.2x", color: "#3b82f6" },
    ig: { label: "Instagram", growth: "92%", roi: "+41%", conv: "4.5x", color: "#ec4899" },
    tw: { label: "Twitter", growth: "71%", roi: "+18%", conv: "2.1x", color: "#1d9bf0" },
    li: { label: "LinkedIn", growth: "96%", roi: "+33%", conv: "5.8x", color: "#0a66c2" }
  };

  const handleServiceClick = (key) => {
    setIsFlooding(true);
    setTimeout(() => {
      setSelectedService(key);
      setIsFlooding(false);
    }, 800);
  };

  const handleBack = () => {
    setIsFlooding(true);
    setTimeout(() => {
      setSelectedService(null);
      setIsFlooding(false);
    }, 800);
  };

  // Content refs
  const s1Ref = useRef(null);
  const s2Ref = useRef(null);
  const s3Ref = useRef(null);
  const s4Ref = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Set initial states
      gsap.set(s2Ref.current, { opacity: 0, pointerEvents: 'none' });
      gsap.set(s3Ref.current, { opacity: 0, pointerEvents: 'none' });
      gsap.set(s4Ref.current, { opacity: 0, pointerEvents: 'none' });

      // Pre-calculate absolute pixels for stability across all browsers
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      
      const stage2W = 320;
      const stage2H = 650;
      const stage3W = Math.min(vw * 0.92, 1200);
      const stage3H = vh * 0.75;
      const stage4W = Math.min(vw * 0.65, 850);
      const stage4H = vh * 0.8;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=600%', 
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });

      tl.to({}, { duration: 0.8 }); 

      // ---- TRANSITION 1 -> 2 (Web to Software - Digital Storm) ----
      const t1To2 = 1.2;
      const stormProxy = { p: 0 };
      
      tl.to(stormProxy, {
        p: 1,
        duration: t1To2,
        ease: "none",
        onStart: () => setIsStormActive(true),
        onUpdate: () => setParticleProgress(stormProxy.p),
        onComplete: () => setIsStormActive(false)
      }, "trans1")
      .to(morphBoxRef.current, {
        width: '320px',
        height: '650px',
        borderRadius: '36px',
        backgroundColor: '#0B1F3A',
        borderColor: 'rgba(255,255,255,0.1)',
        boxShadow: 'inset 0 0 40px rgba(255, 106, 0, 0.2), 0 50px 100px rgba(0,0,0,0.5)',
        duration: t1To2,
        ease: 'power2.inOut'
      }, "trans1")
      .to(s1Ref.current, { 
        opacity: 0, 
        filter: "blur(20px)",
        scale: 0.9,
        duration: t1To2 * 0.6 
      }, "trans1")
      .to(s2Ref.current, { 
        opacity: 1, 
        pointerEvents: 'auto', 
        duration: t1To2 * 0.4 
      }, `trans1+=${t1To2 * 0.6}`)

      /* Pause Phase: Stay as Phone */
      .to(morphBoxRef.current, {
        width: stage2W,
        height: stage2H,
        duration: 1.5,
        ease: 'none'
      }) 

      /* TRANSITION 2 -> 3 (Growth Phase: Physical Expansion) */
      .to(morphBoxRef.current, {
        width: stage3W,
        height: stage3H,
        borderRadius: '24px',
        backgroundColor: '#0f172a',
        borderColor: 'rgba(255,255,255,0.05)',
        boxShadow: '0 40px 100px -20px rgba(79, 70, 229, 0.3)',
        duration: 2.0,
        ease: 'power3.inOut',
        overwrite: 'auto' // Defensive: prevent legacy Stage 1-2 tweens from fighting expansion
      }, "trans2_content")
      .to(s2Ref.current, { 
        opacity: 0, 
        duration: 0.8, 
        pointerEvents: 'none', 
        ease: 'none' 
      }, "trans2_content+=1.2")
      .to(s3Ref.current, 
        { opacity: 1, scale: 1, pointerEvents: 'auto', duration: 1.0 }, 
        "trans2_content+=1.0")

      /* Pause Phase: Stay as Dashboard */
      .to(morphBoxRef.current, {
        width: stage3W,
        height: stage3H,
        duration: 1.5,
        ease: 'none'
      })

      /* TRANSITION 3 -> 4 (Marketing to SEO) */
      .to(morphBoxRef.current, {
        width: stage4W,
        height: stage4H,
        borderRadius: '20px',
        backgroundColor: '#ff6a00',
        borderColor: 'rgba(255,255,255,0.1)',
        boxShadow: '0 25px 50px -12px rgba(255, 106, 0, 0.4)',
        duration: 1.2,
        ease: 'power2.inOut',
        overwrite: 'auto'
      }, "trans3_content")
      .to(s3Ref.current, { opacity: 0, pointerEvents: 'none', duration: 0.48 }, "trans3_content")
      .to(s4Ref.current, { opacity: 1, pointerEvents: 'auto', duration: 0.48 }, "trans3_content+=0.72");

      // SEO Dominance Sequence (Stage 4)
      tl.fromTo('.seo-target-item', 
        { y: 450, opacity: 0, scale: 0.95, backgroundColor: '#ffffff', zIndex: 10, boxShadow: '0 0 0 rgba(0,0,0,0)' }, 
        { y: -402, opacity: 1, scale: 1, backgroundColor: '#0B1F3A', borderColor: '#0B1F3A', boxShadow: '0 20px 40px rgba(11, 31, 58, 0.3)', duration: 1.4, ease: 'power4.inOut' }, "trans4")
      .to('.seo-target-item .text-slate-900', { color: '#ffffff', duration: 1.4, ease: 'power4.inOut' }, "trans4")
      .to('.seo-target-item .text-slate-700', { color: 'rgba(255,255,255,0.8)', duration: 1.4, ease: 'power4.inOut' }, "trans4")
      .to('.seo-competitor-1', { y: 134, duration: 1.2, ease: 'power3.inOut' }, "trans4+=0.1")
      .to('.seo-competitor-2', { y: 134, duration: 1.2, ease: 'power3.inOut' }, "trans4+=0.1")
      .to('.seo-competitor-3', { y: 134, duration: 1.2, ease: 'power3.inOut' }, "trans4+=0.1")
      
      // Dynamic Rank Badge Updates
      .to('.seo-target-badge', { color: '#ff6a00', textContent: 1, snap: { textContent: 1 }, duration: 1.4, ease: 'power2.out' }, "trans4")
      .to('.seo-competitor-1 .s-badge', { textContent: "#2", duration: 0.1 }, "trans4+=0.8")
      .to('.seo-competitor-2 .s-badge', { textContent: "#3", duration: 0.1 }, "trans4+=0.8")
      .to('.seo-competitor-3 .s-badge', { textContent: "#4", duration: 0.1 }, "trans4+=0.8");

      tl.to({}, { duration: 1.0 });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="services-master-section" ref={sectionRef} id="services">
      <div className="services-sticky-wrap">
        <div className="morph-container" ref={morphBoxRef}>
          
          {/* DIGITAL STORM OVERLAY (Canvas) */}
          <BinaryStorm progress={particleProgress} isActive={isStormActive} />
          
          {/* STAGE 1: WEB DEVELOPMENT */}
          <div className="morph-content stage-1" ref={s1Ref}>
            <motion.div className="saas-nav" initial={{ y: -20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <div className="s-logo"><div className="s-logo-mark"></div><span>Web Development</span></div>
              <div className="s-links"><span>Features</span><span>Case Studies</span><span>Pricing</span></div>
            </motion.div>
            <div className="saas-hero">
              <div className="saas-mask-line"><motion.h1 initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }}>We build digital experiences that convert.</motion.h1></div>
              <motion.p className="saas-subtext" initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }}>Engineered for speed, designed for trust. We engineer premium, modern front-ends that feel hyper-responsive and polished.</motion.p>
              <motion.div className="saas-btn-group" initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.8 }}>
                <div className="saas-btn primary">View Service</div>
                <div className="saas-btn secondary">Contact Us</div>
              </motion.div>
            </div>
            <motion.div className="saas-visual-preview" initial={{ y: 80, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 1.0, delay: 1.0 }}>
              <div className="sv-header"><div className="sv-dots"><div/><div/><div/></div><div className="sv-search"></div></div>
              <div className="sv-body">
                <div className="sv-sidebar"><div className="sv-menu-line"></div><div className="sv-menu-line short"></div></div>
                <div className="sv-content"><div className="sv-card"><div className="svc-header"></div><div className="svc-row"></div></div></div>
              </div>
            </motion.div>
          </div>

          {/* ---------------- STAGE 2: SOFTWARE DEVELOPMENT (Strict Tactile UI) ---------------- */}
          <div className="morph-content stage-2" ref={s2Ref}>
            
            {/* 3-Layer Parallax Binary Background */}
            <div className="binary-parallax-wrap">
              <motion.div className="binary-layer layer-bg" animate={{ y: [0, -400] }} transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}>{"10 01 11 00 10 10 11 01\n".repeat(40)}</motion.div>
              <motion.div className="binary-layer layer-mid" animate={{ y: [0, -600] }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}>{"0110 1001 1100 0011 1010\n".repeat(40)}</motion.div>
              <motion.div className="binary-layer layer-fg" animate={{ y: [0, -800] }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}>{"10101100 00110110\n".repeat(40)}</motion.div>
              <motion.div className="binary-glow-pulse" animate={{ opacity: [0, 0.4, 0], scale: [0.8, 1.2, 0.8] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />
            </div>

            {/* Binary Flood Transition Overlay (STRICT SCREEN COVER) */}
            <AnimatePresence>
              {isFlooding && (
                <motion.div 
                   className="binary-flood-overlay"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   transition={{ duration: 0.25 }}
                   style={{ zIndex: 500 }}
                >
                   <div className="flood-binary-cloud">
                     {"1010 0110 1100 0011 1010 0110 1010 0110 1100 0011 1010\n".repeat(40)}
                   </div>
                   <div className="flood-binary-cloud fast">
                     {"0110 1001 1100 0011 1010 0110 1001 1100 0011 1010\n".repeat(40)}
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Glass Glare Effect */}
            <div className="glass-glare-overlay"></div>

            {/* TOTAL RE-MOUNT STRATEGY: UI fades out during flood, re-animates from 0 after. */}
            <AnimatePresence mode="wait">
              {!isFlooding && (
                <motion.div 
                   key={selectedService ? 'detail' : 'menu'}
                   className="app-interface-wrapper"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   transition={{ duration: 0.3 }}
                >
                  {/* Header (Status Bar) */}
                  <div className="app-top-header">
                    <Code2 size={20} color="#ff6a00" />
                    <span className="app-status-text">
                      {selectedService ? servicesData[selectedService].title : "Software Development"}
                    </span>
                  </div>

                  {/* Main Content Area */}
                  <div className="app-main-content">
                    {!selectedService ? (
                      <>
                        <motion.h2 
                           initial={{ opacity: 0, y: 20 }}
                           animate={{ opacity: 1, y: 0 }}
                           className="app-main-title"
                        >
                          Software Development
                        </motion.h2>
                        <motion.p 
                           initial={{ opacity: 0, y: 15 }}
                           animate={{ opacity: 1, y: 0 }}
                           transition={{ delay: 0.1 }}
                           className="app-main-subtext"
                        >
                          Crafting robust, scalable software architectures that power tomorrow's world-class innovations.
                        </motion.p>
                        
                        <div className="app-service-grid">
                          {Object.keys(servicesData).map((key, i) => (
                            <motion.div 
                               key={key} 
                               className="app-service-pill"
                               onClick={() => handleServiceClick(key)}
                               initial={{ opacity: 0, y: 10 }}
                               animate={{ opacity: 1, y: 0 }}
                               transition={{ delay: 0.2 + (i * 0.1) }}
                               whileHover={{ scale: 1.05 }}
                               whileTap={{ scale: 0.95 }}
                            >
                               {servicesData[key].title}
                            </motion.div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <motion.div 
                        className="app-detail-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <motion.h2 
                           initial={{ opacity: 0, y: 10 }}
                           animate={{ opacity: 1, y: 0 }}
                           className="app-detail-title" 
                           style={{ color: servicesData[selectedService].accent }}
                        >
                          {servicesData[selectedService].title}
                        </motion.h2>
                        <motion.p 
                           initial={{ opacity: 0, y: 10 }}
                           animate={{ opacity: 1, y: 0 }}
                           transition={{ delay: 0.1 }}
                           className="app-detail-desc"
                        >
                           {servicesData[selectedService].desc}
                        </motion.p>
                        
                        <div className="app-capability-list">
                           {["Full-Spectrum Architecture", "Zero-Downtime Protocols", "Infinite Cloud Scaling"].map((cap, i) => (
                             <motion.div 
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + (i * 0.1) }}
                                className="ac-item"
                             >
                               <span></span> {cap}
                             </motion.div>
                           ))}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* STAGE 2 ACTION BUTTONS */}
                  <motion.div 
                     className="app-action-btns"
                     initial={{ opacity: 0, scale: 0.9 }}
                     animate={{ opacity: 1, scale: 1 }}
                     transition={{ delay: 0.5 }}
                  >
                    {!selectedService ? (
                      <>
                        <motion.div 
                           className="app-btn-ui primary" 
                           whileHover={{ scale: 1.04 }} 
                           whileTap={{ scale: 0.96 }}
                        >
                           <span>View Service</span>
                        </motion.div>
                        <motion.div 
                           className="app-btn-ui secondary" 
                           whileHover={{ y: -2, backgroundColor: "#fff", color: "#0B1F3A" }} 
                           whileTap={{ scale: 0.96 }}
                        >
                           <span>Contact Us</span>
                        </motion.div>
                      </>
                    ) : (
                      <>
                        <motion.div 
                           className="app-btn-ui primary" 
                           whileHover={{ scale: 1.04 }} 
                           whileTap={{ scale: 0.96 }}
                        >
                           <span>View {servicesData[selectedService].title}</span>
                        </motion.div>
                        <motion.div 
                           className="app-btn-ui secondary" 
                           onClick={handleBack} 
                           whileHover={{ y: -2, backgroundColor: "#fff", color: "#0B1F3A" }} 
                           whileTap={{ scale: 0.96 }}
                        >
                           <span>Back</span>
                        </motion.div>
                      </>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* STAGE 3: DIGITAL MARKETING (Redesigned) */}
          <div className="morph-content stage-3" ref={s3Ref}>
            <div className="marketing-grid">
              {/* Left Column: Narrative & CTA */}
              <div className="m-column m-left">
                <motion.h2 
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="m-heading"
                >
                  Digital Marketing
                </motion.h2>
                <motion.p 
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="m-description"
                >
                  We engineer hyper-targeted growth strategies that dominate the digital landscape. 
                  From algorithmic precision to viral creative, we scale your presence and 
                  multiply your ROI with data-backed execution.
                </motion.p>
                <div className="m-btn-stack">
                  <motion.div 
                    className="m-btn primary"
                    whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 25px rgba(79, 70, 229, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Services
                  </motion.div>
                  <motion.div 
                    className="m-btn secondary"
                    whileHover={{ scale: 1.05, borderColor: "#fff", color: "#fff" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Contact Us
                  </motion.div>
                </div>
              </div>

              {/* Right Column: Visualization */}
              <div className="m-column m-right">
                <div className="growth-bars-row">
                  {Object.keys(marketingStats).map((key, idx) => (
                    <div 
                      key={idx} 
                      className={`growth-bar-item ${selectedPlatform === key ? 'active' : ''}`}
                      onClick={() => setSelectedPlatform(selectedPlatform === key ? null : key)}
                    >
                      <div className="bar-val">{marketingStats[key].growth}</div>
                      <div className="bar-track">
                        <motion.div 
                          className="bar-progress"
                          initial={{ height: 0 }}
                          whileInView={{ height: marketingStats[key].growth }}
                          transition={{ duration: 1.5, delay: 0.4 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="bar-shine"></div>
                        </motion.div>
                      </div>
                      <div className="bar-platform">{marketingStats[key].label.substring(0, 2).toUpperCase()}</div>
                    </div>
                  ))}
                </div>

                {/* Glass Detail Overlay & Backdrop */}
                <AnimatePresence>
                  {selectedPlatform && (
                    <>
                      <motion.div 
                        className="m-detail-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedPlatform(null)}
                      />
                      <motion.div 
                        className="m-detail-overlay"
                        initial={{ opacity: 0, scale: 0.9, x: "-50%", y: "-40%" }}
                        animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                        exit={{ opacity: 0, scale: 0.9, x: "-50%", y: "-40%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                      >
                        <div className="m-detail-header">
                          <div className="m-platform-indicator" style={{ backgroundColor: marketingStats[selectedPlatform].color }} />
                          <h3>{marketingStats[selectedPlatform].label} Performance</h3>
                          <button className="m-detail-close" onClick={() => setSelectedPlatform(null)}>×</button>
                        </div>
                        <div className="m-detail-stats">
                          <div className="m-stat-card">
                            <span className="m-stat-val">{marketingStats[selectedPlatform].roi}</span>
                            <span className="m-stat-lbl">ROI Lift</span>
                          </div>
                          <div className="m-stat-card">
                            <span className="m-stat-val">{marketingStats[selectedPlatform].conv}</span>
                            <span className="m-stat-lbl">Scale</span>
                          </div>
                          <div className="m-stat-card">
                            <span className="m-stat-val">Live</span>
                            <span className="m-stat-lbl">Optimization</span>
                          </div>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* STAGE 4: SEO DOMINANCE */}
          <div className="morph-content stage-4" ref={s4Ref}>
            <div className="serp-layout">
              <div className="serp-search-bar"><SearchCheck size={20} color="#94a3b8" /><input type="text" readOnly value="premium software agency" /><div className="s-btn">Search</div></div>
              <div className="serp-results-area">
                <div className="serp-header-text"><h2>Search Domination</h2><p>We dictate the algorithm. Ascend past competitors to secure and lock in the top spot.</p></div>
                <div className="serp-list">
                  <div className="serp-row seo-competitor-1"><div className="s-badge text-slate-400">#1</div><div className="s-link-group"><div className="s-url text-slate-400">competitor-alpha.com</div><div className="s-title text-blue-500">Generic Software Solutions</div><div className="s-desc">Offering basic templates...</div></div></div>
                  <div className="serp-row seo-competitor-2"><div className="s-badge text-slate-400">#2</div><div className="s-link-group"><div className="s-url text-slate-400">beta-dev.io</div><div className="s-title text-blue-500">Another Standard Agency</div><div className="s-desc">We build websites...</div></div></div>
                  <div className="serp-row seo-competitor-3"><div className="s-badge text-slate-400">#3</div><div className="s-link-group"><div className="s-url text-slate-400">omega-designs.net</div><div className="s-title text-blue-500">Cheap Logos & Sites</div><div className="s-desc">Fast and simple...</div></div></div>
                  <div className="serp-row seo-target-item">
                     <div className="s-badge seo-target-badge font-bold">#10</div>
                     <div className="s-link-group">
                       <div className="s-url font-bold text-orange-target">your-empire.com</div>
                       <div className="s-title text-xl font-bold text-slate-900">Premium Software & Growth Agency</div>
                       <div className="s-desc text-slate-700 font-medium">Unbreakable authority. Hyper-optimized systems designed to crush competitors and scale revenue.</div>
                     </div>
                     <div className="seo-checkmarks"><span><CheckCircle2 size={14}/> Tech</span><span><CheckCircle2 size={14}/> Rank</span><span><CheckCircle2 size={14}/> Backlinks</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
